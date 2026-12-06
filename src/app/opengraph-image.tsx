import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = "Ganji Manogna, Software Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", alignItems: "center",
      padding: 78, gap: 58, color: "#302039", background: "#f8f1f8",
    }}>
      <div style={{
        display: "flex", alignItems: "center", justifyContent: "center", width: 245, height: 280,
        borderRadius: "48% 48% 20% 20%", background: "#e4d5f2", color: "#694785", fontSize: 85,
      }}>{profile.initials}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 15 }}>
        <div style={{ fontSize: 65, fontWeight: 700 }}>{profile.name}</div>
        <div style={{ fontSize: 30, color: "#694785" }}>{profile.role + " · Data Science Graduate"}</div>
      </div>
    </div>,
    size,
  );
}
