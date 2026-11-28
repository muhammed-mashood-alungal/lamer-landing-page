import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { site } from "../lib/site";

export const dynamic = "force-static";
export const alt = site.fullName;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const svg = readFileSync(join(process.cwd(), "public/logo.svg"), "utf8");
  const logo = `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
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
          background: "linear-gradient(180deg, #FFFFFF 0%, #EEF3F8 100%)",
          color: "#1F2A44",
          position: "relative",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logo} width={548} height={200} alt="" />
        <div style={{ marginTop: 44, fontSize: 34, color: "#4A5878" }}>{site.tagline}</div>
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: 70,
            background: "#A9C0DA",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
            color: "#1F2A44",
          }}
        >
          Mamburam Road, Kavungal Para · Open every day 9 AM – 10 PM
        </div>
      </div>
    ),
    size
  );
}
