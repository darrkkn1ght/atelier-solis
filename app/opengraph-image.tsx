import { ImageResponse } from "next/og";
import { studioConfig } from "@/data/studio";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#F4F1EA",
          color: "#141413",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 76px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 16,
            letterSpacing: "0.26em",
            textTransform: "uppercase",
            color: "#B4532A",
            fontFamily: "sans-serif",
            fontWeight: 600,
          }}
        >
          <span>ARCHITECTURE &amp; SPATIAL INTERIORS</span>
          <span style={{ color: "#666159" }}>LAGOS · LISBON · LONDON</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 104,
              lineHeight: 0.94,
              color: "#141413",
              display: "flex",
            }}
          >
            {studioConfig.name}
            <span style={{ color: "#B4532A" }}>.</span>
          </div>
          <div
            style={{
              fontSize: 32,
              fontStyle: "italic",
              color: "#666159",
            }}
          >
            {studioConfig.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(20,20,19,0.14)",
            paddingTop: 24,
            fontSize: 16,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#666159",
            fontFamily: "sans-serif",
          }}
        >
          <span>ESTABLISHED {studioConfig.founded}</span>
          <span style={{ color: "#B4532A" }}>SELECTED MONOGRAPHS</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
