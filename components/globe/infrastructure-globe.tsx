"use client";

import { useEffect, useRef, useState } from "react";
import {
  nodes,
  connections,
  deliveryTargets,
  type SiteNode,
} from "@/content/infrastructure";
import { NodePanel } from "./node-panel";
import "cesium/Build/Cesium/Widgets/widgets.css";

declare global {
  interface Window {
    CESIUM_BASE_URL?: string;
  }
}

const NODE_COLOR: Record<SiteNode["kind"], string> = {
  primary: "#f5a623",
  processing: "#ffd28a",
  edge: "#8ab6ff",
};

// Server-rack footprint and height in meters, by node kind. Sized against the
// default camera altitude so a rack reads as a small marker, not a landmark.
const NODE_SIZE: Record<SiteNode["kind"], { width: number; height: number }> = {
  primary: { width: 70000, height: 150000 },
  processing: { width: 54000, height: 108000 },
  edge: { width: 54000, height: 108000 },
};

type LonLat = { lat: number; lon: number };

// Point at parameter t along an arc between two coordinates, lifted at the
// midpoint so the arc reads as a connection rather than a chord through the
// globe. Shared by the static dashed links and the animated tile packets.
function arcPointAt(
  Cesium: typeof import("cesium"),
  from: LonLat,
  to: LonLat,
  t: number,
) {
  const distance = Math.hypot(to.lat - from.lat, to.lon - from.lon);
  const peak = 120000 + distance * 22000;

  return Cesium.Cartesian3.fromDegrees(
    from.lon + (to.lon - from.lon) * t,
    from.lat + (to.lat - from.lat) * t,
    Math.sin(t * Math.PI) * peak,
  );
}

// Draws a small square glyph with a lighter inset, so a traveling packet
// reads as a map tile rather than a generic dot. Built on a canvas rather
// than an image asset, since it's just a few flat rectangles.
function buildTileGlyph(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;

  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#f5a623";
    ctx.fillRect(0, 0, 16, 16);
    ctx.fillStyle = "#fff3da";
    ctx.fillRect(3, 3, 10, 10);
  }

  return canvas;
}

// Generic person silhouette: a head circle plus rounded shoulders, so field
// sites read as anonymous end users rather than named, identifiable places.
function buildUserGlyph(): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = 20;
  canvas.height = 20;

  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#d8dbe3";
    ctx.beginPath();
    ctx.arc(10, 6.5, 4, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(4, 19);
    ctx.lineTo(4, 15);
    ctx.quadraticCurveTo(4, 10.5, 10, 10.5);
    ctx.quadraticCurveTo(16, 10.5, 16, 15);
    ctx.lineTo(16, 19);
    ctx.closePath();
    ctx.fill();
  }

  return canvas;
}

// Draws the front face of a rack cabinet: side rails, stacked rack units with
// vent slits, and status LEDs lit in the node's accent. Used as the box
// material so the chassis reads as actual hardware at a glance, rather than
// the flat stripe pattern it replaces. Cached per kind — six nodes share three
// textures.
const rackTextures = new Map<SiteNode["kind"], HTMLCanvasElement>();

function rackTexture(kind: SiteNode["kind"]): HTMLCanvasElement {
  const cached = rackTextures.get(kind);

  if (cached) return cached;

  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 256;

  const ctx = canvas.getContext("2d");

  if (!ctx) return canvas;

  const accent = NODE_COLOR[kind];

  ctx.fillStyle = "#191c22";
  ctx.fillRect(0, 0, 128, 256);

  // Vertical mounting rails down both edges, framing the units between them.
  ctx.fillStyle = "#2f3540";
  ctx.fillRect(0, 0, 11, 256);
  ctx.fillRect(117, 0, 11, 256);

  const unitHeight = 26;
  const gap = 3;

  for (let i = 0; i < 9; i += 1) {
    const y = 8 + i * (unitHeight + gap);

    ctx.fillStyle = "#252a33";
    ctx.fillRect(13, y, 102, unitHeight);

    // A one-pixel highlight along the top edge fakes a bevel, so stacked
    // units stay readable as separate boxes once the texture is minified.
    ctx.fillStyle = "#39404c";
    ctx.fillRect(13, y, 102, 1);

    ctx.fillStyle = "#14171c";

    for (let slit = 0; slit < 5; slit += 1) {
      ctx.fillRect(20, y + 7 + slit * 3, 52, 2);
    }

    // Every third unit runs dark, breaking the repeat so the stack doesn't
    // read as one uniform grid.
    if (i % 3 !== 2) {
      ctx.fillStyle = accent;
      ctx.fillRect(96, y + 9, 4, 4);
      ctx.fillStyle = "#5d6572";
      ctx.fillRect(104, y + 9, 4, 4);
    }
  }

  // Depth falloff toward the base, so the cabinet doesn't read as flat.
  const shade = ctx.createLinearGradient(0, 0, 0, 256);
  shade.addColorStop(0, "rgba(255,255,255,0.05)");
  shade.addColorStop(0.45, "rgba(0,0,0,0)");
  shade.addColorStop(1, "rgba(0,0,0,0.4)");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 128, 256);

  rackTextures.set(kind, canvas);

  return canvas;
}

function arcPositions(Cesium: typeof import("cesium"), from: LonLat, to: LonLat) {
  const segments = 48;
  const positions: import("cesium").Cartesian3[] = [];

  for (let i = 0; i <= segments; i += 1) {
    positions.push(arcPointAt(Cesium, from, to, i / segments));
  }

  return positions;
}

// Builds a procedural server-rack marker: a texture-mapped cabinet, a wider
// top plate that caps the silhouette, a glowing accent light bar standing in
// for a status light, and a soft footprint glow anchoring it to the map.
// Built from primitives rather than an imported glTF, so there is no external
// model asset to source, license, or fail to load.
function addServerMarker(
  Cesium: typeof import("cesium"),
  viewer: import("cesium").Viewer,
  node: SiteNode,
) {
  const { width, height } = NODE_SIZE[node.kind];
  const depth = width * 0.85;
  const plateHeight = height * 0.05;
  const barHeight = height * 0.035;
  const accent = Cesium.Color.fromCssColorString(NODE_COLOR[node.kind]);

  const groundPosition = Cesium.Cartesian3.fromDegrees(node.lon, node.lat, 0);
  const orientation = Cesium.Transforms.headingPitchRollQuaternion(
    groundPosition,
    new Cesium.HeadingPitchRoll(0, 0, 0),
  );

  const chassisPosition = Cesium.Cartesian3.fromDegrees(node.lon, node.lat, height / 2);

  // Sits at ground level under the cabinet, reading as spill from the rack's
  // own lighting. Also widens the click target on a small marker.
  viewer.entities.add({
    id: `${node.id}__pad`,
    position: groundPosition,
    ellipse: {
      semiMajorAxis: width * 1.7,
      semiMinorAxis: width * 1.7,
      material: new Cesium.ColorMaterialProperty(accent.withAlpha(0.12)),
      outline: true,
      outlineColor: accent.withAlpha(0.34),
    },
  });

  viewer.entities.add({
    id: node.id,
    position: chassisPosition,
    orientation,
    box: {
      dimensions: new Cesium.Cartesian3(width, depth, height),
      material: new Cesium.ImageMaterialProperty({
        image: rackTexture(node.kind),
      }),
      outline: true,
      outlineColor: Cesium.Color.fromCssColorString("#15161a"),
    },
    label: {
      text: node.name,
      font: "500 13px ui-sans-serif, system-ui, sans-serif",
      fillColor: Cesium.Color.fromCssColorString("#ededef"),
      showBackground: true,
      backgroundColor: Cesium.Color.fromCssColorString("#141416").withAlpha(0.85),
      backgroundPadding: new Cesium.Cartesian2(8, 5),
      pixelOffset: new Cesium.Cartesian2(
        node.labelOffset?.[0] ?? 0,
        node.labelOffset?.[1] ?? -32,
      ),
      verticalOrigin: node.labelOffset
        ? Cesium.VerticalOrigin.CENTER
        : Cesium.VerticalOrigin.BOTTOM,
      disableDepthTestDistance: Number.POSITIVE_INFINITY,
    },
  });

  // Separate entities so each can sit at its own height above the chassis;
  // suffixed ids so a click on any of them still resolves back to the parent
  // node below.
  viewer.entities.add({
    id: `${node.id}__plate`,
    position: Cesium.Cartesian3.fromDegrees(node.lon, node.lat, height + plateHeight / 2),
    orientation,
    box: {
      dimensions: new Cesium.Cartesian3(width * 1.08, depth * 1.08, plateHeight),
      material: new Cesium.ColorMaterialProperty(
        Cesium.Color.fromCssColorString("#3b414d"),
      ),
      outline: true,
      outlineColor: Cesium.Color.fromCssColorString("#15161a"),
    },
  });

  viewer.entities.add({
    id: `${node.id}__light`,
    position: Cesium.Cartesian3.fromDegrees(
      node.lon,
      node.lat,
      height + plateHeight + barHeight / 2,
    ),
    orientation,
    box: {
      dimensions: new Cesium.Cartesian3(width * 0.5, depth * 0.5, barHeight),
      material: new Cesium.ColorMaterialProperty(accent),
    },
  });
}

// Resolves once a flyTo completes; a cancelled or superseded flight never
// calls `complete`, so callers race this against the tour's own cancellation
// flag rather than relying on this promise alone to settle in time.
function flyToAsync(
  camera: import("cesium").Camera,
  options: Parameters<import("cesium").Camera["flyTo"]>[0],
) {
  return new Promise<void>((resolve) => {
    camera.flyTo({ ...options, complete: () => resolve() });
  });
}

// A cancellable dwell: resolves early, within one poll interval, once
// `cancelledRef` flips — so a mid-tour click stops the show promptly rather
// than finishing out the current node's dwell time.
function wait(ms: number, cancelledRef: { current: boolean }) {
  return new Promise<void>((resolve) => {
    const start = Date.now();
    const id = setInterval(() => {
      if (cancelledRef.current || Date.now() - start >= ms) {
        clearInterval(id);
        resolve();
      }
    }, 150);
  });
}

export default function InfrastructureGlobe() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<SiteNode | null>(null);
  const [ready, setReady] = useState(false);
  const [touring, setTouring] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const tourCancelledRef = useRef(false);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    let viewer: import("cesium").Viewer | undefined;
    let disposed = false;

    // Strict Mode double-invokes this effect in dev (mount, cleanup, mount
    // again). The cleanup below sets this ref's flag, and the ref survives
    // both invocations — reset it here or the throwaway first mount's
    // cleanup permanently cancels the tour before the real mount's tour
    // even starts.
    tourCancelledRef.current = false;

    async function boot() {
      // Fire-and-forget below (no caller awaits boot()); without this, any
      // throw here — a bad WebGL context, a blocked asset, whatever —
      // becomes a silent unhandled rejection and the loading state never
      // clears, with no visible signal of what went wrong.
      try {
        await bootGlobe();
      } catch (err) {
        console.error("Infrastructure globe failed to load:", err);
        if (!disposed) {
          setError(err instanceof Error ? err.message : String(err));
        }
      }
    }

    async function bootGlobe() {
      window.CESIUM_BASE_URL = "/cesium";
      const Cesium = await import("cesium");

      if (disposed || !container) return;

      viewer = new Cesium.Viewer(container, {
        baseLayer: false,
        animation: false,
        timeline: false,
        geocoder: false,
        homeButton: false,
        sceneModePicker: false,
        baseLayerPicker: false,
        navigationHelpButton: false,
        fullscreenButton: false,
        selectionIndicator: false,
        infoBox: false,
        creditContainer: document.createElement("div"),
      });

      const { scene, camera } = viewer;

      // Cesium's clock defaults to shouldAnimate: false when the Animation
      // widget is disabled, which would freeze the tile-delivery packets
      // (their position is driven by elapsed clock time) even though the
      // dash-pattern flow keeps moving via its own frame counter.
      viewer.clock.shouldAnimate = true;

      // CARTO Dark Matter (no-labels), built on OpenStreetMap data: publicly
      // served, no API key, standard Web Mercator slippy tiles. The
      // no-labels variant keeps the base map free of place names so the six
      // node labels stay the only text on the globe. Requires attribution,
      // rendered by NodePanel's sibling credit line below.
      const darkMatter = new Cesium.UrlTemplateImageryProvider({
        url: "https://basemaps.cartocdn.com/dark_nolabels/{z}/{x}/{y}.png",
        credit: "© OpenStreetMap contributors © CARTO",
        maximumLevel: 18,
      });

      scene.imageryLayers.addImageryProvider(darkMatter);

      scene.globe.baseColor = Cesium.Color.fromCssColorString("#050508");
      scene.globe.showGroundAtmosphere = false;
      scene.globe.enableLighting = false;
      scene.backgroundColor = Cesium.Color.TRANSPARENT;
      if (scene.skyBox) scene.skyBox.show = false;
      if (scene.sun) scene.sun.show = false;
      if (scene.moon) scene.moon.show = false;

      if (scene.skyAtmosphere) {
        scene.skyAtmosphere.show = true;
        scene.skyAtmosphere.hueShift = 0.55;
        scene.skyAtmosphere.saturationShift = -0.4;
        scene.skyAtmosphere.brightnessShift = -0.35;
      }

      scene.screenSpaceCameraController.enableTilt = false;
      scene.screenSpaceCameraController.minimumZoomDistance = 800000;
      scene.screenSpaceCameraController.maximumZoomDistance = 14000000;

      if (disposed) return;

      // Marching-ants flow along each link by rotating a 16-bit dash pattern.
      // Advanced only every few frames, well below the render rate, so the
      // flow reads as a steady pulse rather than a flicker.
      let frame = 0;
      let tick = 0;
      const dashPattern = new Cesium.CallbackProperty(() => {
        const base = 0b1111000011110000;
        const shift = tick % 16;
        return ((base >>> shift) | (base << (16 - shift))) & 0xffff;
      }, false);

      const nodeById = new Map(nodes.map((node) => [node.id, node]));

      for (const [fromId, toId] of connections) {
        const from = nodeById.get(fromId);
        const to = nodeById.get(toId);

        if (!from || !to) continue;

        viewer.entities.add({
          polyline: {
            positions: arcPositions(Cesium, from, to),
            width: 1.6,
            material: new Cesium.PolylineDashMaterialProperty({
              color: Cesium.Color.fromCssColorString("#f5a623").withAlpha(0.75),
              gapColor: Cesium.Color.TRANSPARENT,
              dashLength: 18,
              dashPattern,
            }),
          },
        });
      }

      for (const node of nodes) {
        addServerMarker(Cesium, viewer, node);
      }

      // Field sites receiving rendered tiles: one anonymous user per node,
      // positioned as a short offset from its server so the delivery line
      // stays legible next to the backbone links rather than crossing them.
      const tileImage = buildTileGlyph();
      const userImage = buildUserGlyph();
      const clockStart = Cesium.JulianDate.clone(viewer.clock.currentTime);
      const deliveryColor = Cesium.Color.fromCssColorString("#8ab6ff");

      for (const target of deliveryTargets) {
        const source = nodeById.get(target.sourceNodeId);

        if (!source) continue;

        const userPos: LonLat = {
          lon: source.lon + target.offset[0],
          lat: source.lat + target.offset[1],
        };

        // Solid blue line, distinct from the amber dashed backbone links, so
        // "server to server" and "server to user" read as two different
        // kinds of connection at a glance.
        viewer.entities.add({
          polyline: {
            positions: arcPositions(Cesium, source, userPos),
            width: 1.2,
            material: new Cesium.ColorMaterialProperty(deliveryColor.withAlpha(0.55)),
          },
        });

        viewer.entities.add({
          position: Cesium.Cartesian3.fromDegrees(userPos.lon, userPos.lat),
          billboard: {
            image: userImage,
            width: 16,
            height: 16,
            disableDepthTestDistance: Number.POSITIVE_INFINITY,
          },
        });

        // Two packets per route, offset half a cycle apart, so a delivery is
        // always mid-flight rather than one packet appearing to teleport back.
        const durationSeconds = 3.4;

        for (const phase of [0, 0.5]) {
          viewer.entities.add({
            position: new Cesium.CallbackPositionProperty((time) => {
              const elapsed = Cesium.JulianDate.secondsDifference(
                time ?? clockStart,
                clockStart,
              );
              const t = (((elapsed / durationSeconds) + phase) % 1 + 1) % 1;

              return arcPointAt(Cesium, source, userPos, t);
            }, false),
            billboard: {
              image: tileImage,
              width: 12,
              height: 12,
              disableDepthTestDistance: Number.POSITIVE_INFINITY,
            },
          });
        }
      }

      viewer.clock.onTick.addEventListener(() => {
        frame += 1;

        if (frame % 5 === 0) {
          tick += 1;
        }
      });

      const handler = new Cesium.ScreenSpaceEventHandler(scene.canvas);

      handler.setInputAction((movement: { position: import("cesium").Cartesian2 }) => {
        const picked = scene.pick(movement.position);
        const id: string | undefined = picked?.id?.id;
        const baseId = id?.replace(/__[a-z]+$/, "");
        const node = baseId ? nodeById.get(baseId) : undefined;

        setSelected(node ?? null);
      }, Cesium.ScreenSpaceEventType.LEFT_CLICK);

      // Any real pointer/wheel contact on the canvas ends the guided tour and
      // hands control back — checked between tour steps, not by cancelling
      // an in-flight camera.flyTo (which would fight the user's own gesture).
      const endTour = () => {
        tourCancelledRef.current = true;
      };
      scene.canvas.addEventListener("pointerdown", endTour, { passive: true });
      scene.canvas.addEventListener("wheel", endTour, { passive: true });

      // Framed so Delhi (28.6N) and Chennai (13N) both stay comfortably in view.
      camera.setView({
        destination: Cesium.Cartesian3.fromDegrees(80, 14, 9000000),
      });

      setReady(true);

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      await flyToAsync(camera, {
        destination: Cesium.Cartesian3.fromDegrees(80, 20.5, 5400000),
        duration: 2.4,
      });

      // Reduced motion gets the establishing shot above and stops there —
      // an unrequested flight through six more camera moves is exactly the
      // kind of motion that setting exists to suppress.
      if (disposed || reduceMotion || tourCancelledRef.current) return;

      setTouring(true);

      for (const node of nodes) {
        if (tourCancelledRef.current || disposed) break;

        // viewer.flyTo(entity) frames that entity's own bounding sphere —
        // camera.flyTo(destination) instead places the *eye* at the given
        // point, so a node's own coordinates plus a shallow pitch looked
        // past it toward the horizon rather than at it.
        const entity = viewer.entities.getById(node.id);

        if (entity) {
          // A steep, face-on approach flattens the rack into a square — all
          // you see is its top plate. Dropping the pitch toward the horizon
          // and swinging the heading off-axis puts the camera on a corner, so
          // two faces and the full height read at once and the cabinet lands
          // as a solid rather than a tile.
          await viewer.flyTo(entity, {
            duration: 1.8,
            offset: new Cesium.HeadingPitchRange(
              Cesium.Math.toRadians(35),
              Cesium.Math.toRadians(-26),
              820000,
            ),
          });
        }

        if (tourCancelledRef.current || disposed) break;

        setSelected(node);
        await wait(3200, tourCancelledRef);
      }

      if (!disposed) setTouring(false);

      if (!disposed && !tourCancelledRef.current) {
        setSelected(null);
        await flyToAsync(camera, {
          destination: Cesium.Cartesian3.fromDegrees(80, 20.5, 5400000),
          duration: 2.2,
        });
      }
    }

    boot();

    return () => {
      disposed = true;
      tourCancelledRef.current = true;
      viewer?.destroy();
    };
  }, []);

  // Closing the panel mid-tour is as much a "give me control" signal as
  // touching the map — end the tour rather than letting it reopen the panel
  // on the next node a moment later.
  function handlePanelClose() {
    tourCancelledRef.current = true;
    setTouring(false);
    setSelected(null);
  }

  return (
    <div className="infrastructure-globe relative overflow-hidden rounded-xl border border-line bg-ink">
      <div
        ref={containerRef}
        className="h-[420px] w-full sm:h-[520px] lg:h-[600px]"
        role="application"
        aria-label="Interactive 3D globe showing distributed processing infrastructure across India"
      />

      {!ready && !error ? (
        <div className="absolute inset-0 flex items-center justify-center bg-ink">
          <p className="font-mono text-xs text-muted">Loading globe…</p>
        </div>
      ) : null}

      {error ? (
        <div className="absolute inset-0 flex items-center justify-center bg-ink px-6 text-center">
          <p className="font-mono text-xs text-muted">
            Couldn&apos;t load the globe: {error}
          </p>
        </div>
      ) : null}

      {/* Cesium's own credit UI is redirected to a detached container above
          (it renders over the canvas by default), but the CARTO/OSM basemap
          still requires visible attribution, so it's rendered here instead.
          Placed before NodePanel so the open panel stacks above it. */}
      <p className="pointer-events-none absolute bottom-2 right-3 font-mono text-[10px] text-muted/70">
        © OpenStreetMap contributors © CARTO
      </p>

      {touring ? (
        // Top-right: the node panel occupies top-left from sm: up, so this
        // is the one corner it never overlaps at any breakpoint.
        <p className="pointer-events-none absolute right-3 top-3 rounded-full border border-line bg-ink/80 px-3 py-1 font-mono text-[10px] text-muted backdrop-blur">
          Touring the deployment · click to explore
        </p>
      ) : null}

      <NodePanel node={selected} onClose={handlePanelClose} />
    </div>
  );
}
