import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { config } from "@/config";

export const alt = `${config.name} Pham, ${config.jobTitle.toLowerCase()} for public services`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#201a5c";
const border = `4px solid ${INK}`;
const asset = (path: string) => readFile(join(process.cwd(), "src/assets", path));

export default async function OpenGraphImage() {
  const [big, text, portrait] = await Promise.all([
    asset("radio-canada/big-bold.woff"),
    asset("radio-canada/semibold.woff"),
    // The renderer can't read the WebP the site uses.
    asset("brian-share.jpg"),
  ]);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        justifyContent: "space-between",
        padding: "0 64px",
        background: "#f6f3ea",
        color: INK,
        fontFamily: "Text",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 690 }}>
        <div style={{ fontFamily: "Big", fontSize: 60, letterSpacing: "-0.04em", lineHeight: 1 }}>
          {`${config.name} Pham`}
        </div>
        <div style={{ fontFamily: "Big", fontSize: 80, letterSpacing: "-0.045em", lineHeight: 0.98, marginTop: 20 }}>
          {config.hero.tagline}
        </div>
        <div style={{ fontSize: 30, marginTop: 36 }}>{`${config.location}, ${config.availability}`}</div>
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: -30,
          transform: "rotate(4deg)",
        }}
      >
        <div style={{ width: 44, height: 120, background: INK }} />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 340,
            padding: 24,
            border,
            borderRadius: 30,
            background: "#ffe45c",
          }}
        >
          <div
            style={{
              display: "flex",
              overflow: "hidden",
              height: 284,
              border,
              borderRadius: 18,
              background: "#a9d2ff",
            }}
          >
            <img src={`data:image/jpeg;base64,${portrait.toString("base64")}`} alt="" width={284} height={284} />
          </div>
          <div style={{ fontFamily: "Big", fontSize: 52, letterSpacing: "-0.04em", marginTop: 14 }}>
            {`${config.name} Pham`}
          </div>
        </div>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Big", data: big, weight: 700 },
        { name: "Text", data: text, weight: 600 },
      ],
    },
  );
}
