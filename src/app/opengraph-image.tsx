import { ImageResponse } from "next/og";

// Placeholder Open Graph artwork (text mark). Replace with approved artwork when the logo is supplied.
export const alt = "C6. Intelligence Multiplied.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#101820", padding: 80, color: "#F5F5F0", fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", width: 120, height: 120, border: "10px solid #C6F65B", color: "#C6F65B", fontSize: 52, fontWeight: 700, alignItems: "center", justifyContent: "center" }}>C6</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 96, fontWeight: 700, letterSpacing: -3 }}>
            Intelligence&nbsp;<span style={{ color: "#C6F65B" }}>Multiplied.</span>
          </div>
          <div style={{ fontSize: 36, color: "rgba(245,245,240,0.75)", marginTop: 20 }}>AI-native global talent & intelligent teams</div>
        </div>
      </div>
    ),
    size,
  );
}
