import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { brandConfig } from "@/config/brand";

export const alt = `${brandConfig.name} – ${brandConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The logo PNG carries the Hindi and English wordmarks as artwork, so no Devanagari font is needed here.
export default async function OpenGraphImage() {
  const logo = await readFile(join(process.cwd(), "public/brand/logo-horizontal-2x.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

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
          gap: "36px",
          background: "#FFF8ED",
          borderTop: "14px solid #39251F",
          borderBottom: "14px solid #B58B55",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={736} height={208} alt="" />
        <div style={{ fontSize: 40, color: "#39251F", fontWeight: 600 }}>{brandConfig.tagline}</div>
        <div style={{ fontSize: 26, color: "#777269" }}>
          Bhajan · Mantra · Aarti · Chalisa · Temples · Panchang · Festivals
        </div>
      </div>
    ),
    size,
  );
}
