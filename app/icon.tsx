import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#141413",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#F4F1EA",
          fontSize: 15,
          fontFamily: "Georgia, serif",
          letterSpacing: "-0.04em",
        }}
      >
        AS
        <span style={{ color: "#B4532A" }}>.</span>
      </div>
    ),
    { ...size }
  );
}
