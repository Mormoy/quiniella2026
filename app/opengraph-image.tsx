import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Quiniela Mundialera 2026 — ¿Quién sabe REALMENTE de fútbol?";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #06101F 0%, #0A1428 60%, #0F1A2D 100%)",
          position: "relative",
        }}
      >
        {/* Glow */}
        <div
          style={{
            position: "absolute",
            top: -120,
            width: 600,
            height: 600,
            borderRadius: 600,
            background: "rgba(255,217,61,0.12)",
            display: "flex",
          }}
        />

        {/* Badge */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            border: "1px solid rgba(255,217,61,0.4)",
            background: "rgba(255,217,61,0.1)",
            color: "#FFD93D",
            padding: "10px 28px",
            borderRadius: 999,
            fontSize: 26,
            letterSpacing: 4,
            marginBottom: 30,
          }}
        >
          ⚽ MUNDIAL 2026 · USA · CANADÁ · MÉXICO
        </div>

        {/* Title */}
        <div
          style={{
            display: "flex",
            fontSize: 84,
            fontWeight: 900,
            color: "#ffffff",
            textAlign: "center",
            lineHeight: 1.05,
            padding: "0 60px",
          }}
        >
          ¿Quién sabe&nbsp;
          <span style={{ color: "#FFD93D" }}>REALMENTE</span>
          &nbsp;de fútbol?
        </div>

        {/* Subtitle */}
        <div
          style={{
            display: "flex",
            fontSize: 34,
            color: "rgba(255,255,255,0.7)",
            marginTop: 28,
          }}
        >
          🏆 Quiniela Mundialera · Compite con tus amigos
        </div>

        {/* Footer brand */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            marginTop: 50,
            color: "#39FF14",
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: 2,
          }}
        >
          Predice · Compite · Gana
        </div>
      </div>
    ),
    { ...size }
  );
}
