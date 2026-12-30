import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { config } from "@/config";

export const alt = `${config.name} Pham, full-stack engineer in govtech and healthcare`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const font = await readFile(join(process.cwd(), "src/assets/jetbrains-mono/medium.woff"));

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 64,
        background: "#0d0c0a",
        color: "#ece8de",
        fontFamily: "JetBrains Mono",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 32 }}>
        <div style={{ width: 20, height: 20, background: "#ec5a47" }} />
        brian.pham
      </div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 94, letterSpacing: "-0.04em", lineHeight: 1.05 }}>
        <div style={{ display: "flex" }}>
          full-stack engineer<span style={{ color: "#ec5a47" }}>.</span>
        </div>
        <div style={{ color: "#a8a291" }}>govtech / healthcare</div>
      </div>
      <div style={{ fontSize: 32, color: "#a8a291" }}>{config.location}</div>
    </div>,
    { ...size, fonts: [{ name: "JetBrains Mono", data: font, weight: 500 }] },
  );
}
