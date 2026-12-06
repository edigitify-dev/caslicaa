import { ImageResponse } from "next/og";

export const alt =
  "Casilica — industrial dehumidification and humidity-control engineering";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        padding: 72,
        color: "white",
        background: "linear-gradient(130deg, #102f29, #234a41 65%, #146b53)",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: 4,
        }}
      >
        CASILICA
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
        <div
          style={{
            display: "flex",
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.06,
            maxWidth: 1000,
          }}
        >
          Industrial humidity control. Engineered for your process.
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#a8e4cd" }}>
          Dehumidifiers · Air handling · Process drying
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 24, color: "#c5d7d1" }}>
        casilica.com
      </div>
    </div>,
    size,
  );
}
