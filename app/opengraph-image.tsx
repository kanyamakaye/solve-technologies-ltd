import { ImageResponse } from "next/og";
import { company } from "@/content/company";

// 1200 × 630 sharing image, generated once at build time.
export const alt = `${company.shortName}: What do you need to solve?`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "linear-gradient(135deg, #0a1235 0%, #182a6b 55%, #1e3f8f 100%)",
          color: "#ffffff",
        }}
      >
        <div style={{ display: "flex", fontSize: 36, color: "#cbd5e1" }}>{company.shortName}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 160, height: 8, background: "linear-gradient(90deg, #60a5fa, #22d3ee, #4ade80)", marginBottom: 40 }} />
          <div style={{ display: "flex", fontSize: 84, fontWeight: 700, lineHeight: 1.1 }}>
            What do you need to solve?
          </div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 34, color: "#cbd5e1" }}>
            Software, databases and IT systems for organisations in Rwanda.
          </div>
        </div>
      </div>
    ),
    size,
  );
}
