import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}, ${site.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const font = await readFile(
    join(process.cwd(), "src/app/_fonts/InstrumentSansCondensed-Bold.ttf"),
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        background: "#f6b91a",
        color: "#1b1d22",
        fontFamily: "Instrument Sans",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          height: 56,
          background: "#1b1d22",
          color: "#fff",
          fontSize: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 88,
            height: 56,
            marginRight: 24,
            background: "#f6b91a",
            color: "#1b1d22",
          }}
        >
          PC
        </div>
        {new URL(site.url).hostname}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          padding: "44px 64px",
          fontSize: 230,
          lineHeight: 0.84,
          letterSpacing: "-0.04em",
        }}
      >
        <span>Patrick</span>
        <span>Carter</span>
      </div>
      <div style={{ display: "flex", padding: "4px 68px", fontSize: 40 }}>
        {`${site.title}. ${site.role} at ${site.employer}.`}
      </div>
    </div>,
    { ...size, fonts: [{ name: "Instrument Sans", data: font }] },
  );
}
