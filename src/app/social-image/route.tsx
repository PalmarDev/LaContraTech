import { ImageResponse } from "next/og";

export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        width: "100%",
        height: "100%",
        background: "#0a141b",
        color: "#f4f7f3",
        padding: 72,
      }}
    >
      <div style={{ display: "flex", color: "#a9efc4", fontSize: 30 }}>
        LA CONTRA TECH · C.A.
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          lineHeight: 1.1,
        }}
      >
        <div>Tecnología que observa.</div>
        <div style={{ color: "#a9efc4" }}>Ideas que transforman.</div>
      </div>
      <div style={{ display: "flex", fontSize: 26 }}>
        Software · Inteligencia artificial · Infraestructura
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
