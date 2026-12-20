import { ImageResponse } from "next/og";

// Open Graph artwork: the C6 logo tile with the tagline.
export const alt = "C6. Intelligence Multiplied.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#101820", padding: 80, color: "#F5F5F0", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", position: "relative", width: 150, height: 150, background: "#8FF903", border: "5px solid #ffffff", borderRadius: 20, boxShadow: "0 0 40px rgba(255,255,255,0.35)" }}>
          <div style={{ position: "absolute", left: 14, top: 4, fontSize: 36, fontWeight: 700, color: "#000" }}>6</div>
          <svg width="140" height="140" viewBox="0 0 100 100" style={{ position: "absolute", left: 0, top: 0 }}>
            <path d="M73.86 35.66A28 28 0 1 0 75.28 68.15L66.19 60.55A16.3 16.3 0 1 1 65.47 44.02Z" fill="#000" />
          </svg>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>
            Intelligence&nbsp;<span style={{ color: "#8FF903" }}>Multiplied.</span>
          </div>
          <div style={{ fontSize: 36, color: "rgba(245,245,240,0.75)", marginTop: 20 }}>AI-native global talent & intelligent teams</div>
        </div>
      </div>
    ),
    size,
  );
}
