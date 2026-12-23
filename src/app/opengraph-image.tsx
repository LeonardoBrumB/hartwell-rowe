import { ImageResponse } from "next/og";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Hartwell & Rowe concept website";
export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 90, background: "#13233a", color: "#ffffff" }}>
      <div style={{ display: "flex", fontSize: 84 }}>{"Hartwell & Rowe"}</div>
      <div style={{ display: "flex", width: 160, height: 12, background: "#d8ab57", marginTop: 30 }} />
      <div style={{ display: "flex", fontSize: 32, marginTop: 30 }}>Concept website</div>
    </div>, size);
}
