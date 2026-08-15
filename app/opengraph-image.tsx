import { ImageResponse } from "next/og";
import { profile } from "@/content/site";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${profile.name} | ${profile.role}`;

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0b",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 24,
              color: "#f5a623",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            {profile.role}
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 62,
              fontWeight: 600,
              color: "#ededef",
              lineHeight: 1.15,
              maxWidth: 980,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              marginTop: 24,
              fontSize: 30,
              color: "#8a8a93",
              lineHeight: 1.4,
              maxWidth: 900,
            }}
          >
            Founding engineer. AI systems, distributed backends, and the cloud
            infrastructure under them.
          </div>
        </div>

        <div style={{ display: "flex", gap: 56, alignItems: "flex-end" }}>
          {[
            ["0→1", "Product built"],
            ["10", "Engineers led"],
            ["90%", "Cost reduction"],
            ["1", "Granted patent"],
          ].map(([value, label]) => (
            <div key={label} style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 44, fontWeight: 600, color: "#f5a623" }}>
                {value}
              </div>
              <div style={{ marginTop: 6, fontSize: 22, color: "#8a8a93" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
