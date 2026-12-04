import { ImageResponse } from "next/og";

export const alt = "MecaLabs: mobile and web apps people love to use";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#0b0c0f",
        color: "#fff",
      }}
    >
      <div style={{ fontSize: 40, color: "#6b96f5", fontWeight: 700 }}>
        MecaLabs
      </div>
      <div
        style={{
          fontSize: 76,
          fontWeight: 800,
          lineHeight: 1.1,
          marginTop: 24,
        }}
      >
        Mobile and web apps people love to use
      </div>
      <div style={{ fontSize: 30, color: "#9aa0ab", marginTop: 32 }}>
        US-based product studio · engineers on four continents
      </div>
    </div>,
    size,
  );
}
