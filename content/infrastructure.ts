// Data behind the 3D infrastructure globe. Represents the shape of the
// distributed geospatial processing platform, not a live deployment.

export type PipelineStage = {
  key: string;
  service: string;
  role: string;
};

export type SiteNode = {
  id: string;
  name: string;
  region: string;
  lat: number;
  lon: number;
  kind: "primary" | "processing" | "edge";
  summary: string;
  pipeline: readonly PipelineStage[];
  // Label nudge in pixels, used where two cities sit close enough to collide.
  labelOffset?: readonly [number, number];
};

export const nodes: readonly SiteNode[] = [
  {
    id: "mumbai",
    name: "Mumbai",
    region: "ap-south-1 · primary region",
    lat: 19.076,
    lon: 72.8777,
    kind: "primary",
    summary:
      "Primary cloud region. API services, job orchestration, and the authoritative tile store all live here.",
    pipeline: [
      { key: "api", service: "API layer", role: "Serves the public API and tile requests" },
      { key: "jobs", service: "Job orchestration", role: "Schedules and tracks processing jobs" },
      { key: "storage", service: "Object storage", role: "Source imagery and rendered tile pyramids" },
      { key: "db", service: "Spatial database", role: "Scene metadata, footprints, tile index" },
      { key: "tiles", service: "Tile output", role: "Vector and raster tiles served to clients" },
    ],
  },
  {
    id: "bengaluru",
    name: "Bengaluru",
    region: "Processing cluster",
    lat: 12.9716,
    lon: 77.5946,
    kind: "processing",
    labelOffset: [-46, 6],
    summary:
      "Photogrammetry compute. Processes large batches of high-resolution imagery into terrain and raster output.",
    pipeline: [
      { key: "jobs", service: "Job orchestration", role: "Distributes work across a compute cluster" },
      { key: "workers", service: "Worker pool", role: "Parallel image-processing workers" },
      { key: "storage", service: "Object storage", role: "Imagery input and processed output" },
      { key: "process", service: "Image processing", role: "Orthomosaic and terrain generation" },
      { key: "tiles", service: "Tile generation", role: "Terrain and raster tile pyramids" },
    ],
  },
  {
    id: "hyderabad",
    name: "Hyderabad",
    region: "Processing cluster",
    lat: 17.385,
    lon: 78.4867,
    kind: "processing",
    labelOffset: [44, -4],
    summary: "Secondary processing capacity, absorbing overflow from large processing runs.",
    pipeline: [
      { key: "jobs", service: "Job orchestration", role: "Overflow queue for large scenes" },
      { key: "workers", service: "Worker pool", role: "Chunked processing of large imagery sets" },
      { key: "storage", service: "Object storage", role: "Intermediate and final artifact storage" },
      { key: "db", service: "Spatial database", role: "Job state and scene indexing" },
      { key: "tiles", service: "Tile output", role: "Written back to the primary tile store" },
    ],
  },
  {
    id: "delhi",
    name: "Delhi NCR",
    region: "Enterprise edge",
    lat: 28.6139,
    lon: 77.209,
    kind: "edge",
    summary:
      "Self-hosted enterprise deployment. Satisfies government data residency requirements, so imagery never leaves the customer's network.",
    pipeline: [
      { key: "orchestration", service: "Container orchestration", role: "Runs the platform on customer-managed hardware" },
      { key: "storage", service: "Object storage", role: "On-premise, self-hosted store" },
      { key: "db", service: "Spatial database", role: "Local scene and tile index" },
      { key: "tiles", service: "Tile server", role: "Vector tiles served inside the customer network" },
    ],
  },
  {
    id: "kolkata",
    name: "Kolkata",
    region: "Enterprise edge",
    lat: 22.5726,
    lon: 88.3639,
    kind: "edge",
    summary:
      "Air-gapped mining deployment. No outbound internet at runtime, so the full platform ships to the site.",
    pipeline: [
      { key: "orchestration", service: "Container orchestration", role: "Fully air-gapped cluster" },
      { key: "jobs", service: "Job runner", role: "Local processing queue" },
      { key: "storage", service: "Object storage", role: "On-premise artifact store" },
      { key: "tiles", service: "Tile server", role: "Terrain tiles for offline survey clients" },
    ],
  },
  {
    id: "chennai",
    name: "Chennai",
    region: "Edge delivery",
    lat: 13.0827,
    lon: 80.2707,
    kind: "edge",
    labelOffset: [40, 6],
    summary:
      "Tile delivery edge. Caches rendered pyramids close to survey teams working in the field.",
    pipeline: [
      { key: "cdn", service: "Edge cache", role: "Caches rendered tiles close to users" },
      { key: "origin", service: "Storage origin", role: "Tile pyramid origin in the primary region" },
      { key: "tiles", service: "Tile serving", role: "Vector and raster tiles served to clients" },
    ],
  },
];

// Directed links: processing and edge sites all reconcile through Mumbai.
export const connections: readonly (readonly [string, string])[] = [
  ["mumbai", "bengaluru"],
  ["mumbai", "hyderabad"],
  ["mumbai", "delhi"],
  ["mumbai", "kolkata"],
  ["mumbai", "chennai"],
  ["bengaluru", "hyderabad"],
  ["bengaluru", "chennai"],
];

export const NODE_KIND_LABEL: Record<SiteNode["kind"], string> = {
  primary: "Primary region",
  processing: "Processing cluster",
  edge: "Edge deployment",
};

// Anonymous end users, one per node, positioned as a small offset from their
// serving node rather than at a real distant city — every server visibly
// ships tiles to someone, and the delivery line stays short and legible
// instead of crossing half the map. Offsets point away from the node cluster
// each one sits in, so the line doesn't cross the backbone links fanning
// through Mumbai.
export type DeliveryTarget = {
  id: string;
  sourceNodeId: string;
  offset: readonly [deltaLon: number, deltaLat: number];
};

// Offsets are ~220-250km (well past the requested 100km minimum) — at the
// globe's default zoom, anything under ~150km reads as touching the server
// icon, so a modest-looking degree offset is deceptively small on screen.
// Mumbai and Chennai are coastal; their offsets point inland rather than out
// to sea.
export const deliveryTargets: readonly DeliveryTarget[] = [
  { id: "mumbai-user", sourceNodeId: "mumbai", offset: [0.54, -1.92] },
  { id: "bengaluru-user", sourceNodeId: "bengaluru", offset: [-0.36, -1.98] },
  { id: "hyderabad-user", sourceNodeId: "hyderabad", offset: [2.16, 0.9] },
  { id: "chennai-user", sourceNodeId: "chennai", offset: [-1.02, -1.72] },
  // East rather than north: Delhi's own label sits above the node, and a
  // northward offset put the user marker directly behind it.
  { id: "delhi-user", sourceNodeId: "delhi", offset: [2.1, 0.2] },
  { id: "kolkata-user", sourceNodeId: "kolkata", offset: [2.16, 0.54] },
];
