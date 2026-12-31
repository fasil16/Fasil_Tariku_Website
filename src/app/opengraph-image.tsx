import { ImageResponse } from "next/og";

export const alt =
  "Fasil Tariku Wondafrash — Lab Supervisor @ SiT & Electromechanical Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0E1116",
          color: "#F3F5F7",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Top Row */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: 20,
              letterSpacing: "0.14em",
              color: "#2DD4BF",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 99,
                background: "#F59E0B",
              }}
            />
            <span>Lab Supervisor @ SiT · Addis Ababa</span>
          </div>
          <div style={{ fontSize: 18, color: "#94A3B8" }}>9.0192° N, 38.7525° E</div>
        </div>

        {/* Center Headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px", maxWidth: "960px" }}>
          <div style={{ fontSize: 74, fontWeight: 700, lineHeight: 1.02, letterSpacing: "-0.03em" }}>
            Fasil Tariku Wondafrash
          </div>
          <div style={{ fontSize: 32, color: "#94A3B8", lineHeight: 1.3 }}>
            Engineering life-saving hardware from local resources.
          </div>
        </div>

        {/* Bottom KPI Strip */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "1px solid #232A35",
            paddingTop: "28px",
            fontSize: 22,
          }}
        >
          <div style={{ display: "flex", gap: "36px", color: "#2DD4BF" }}>
            <span>10 LPM · 90±3% O₂</span>
            <span>2,000+ PPE</span>
            <span>$5,000 USD</span>
            <span>3.93 / 4.00 MSc</span>
          </div>
          <div style={{ color: "#F3F5F7" }}>@FA16AD</div>
        </div>
      </div>
    ),
    { ...size },
  );
}
