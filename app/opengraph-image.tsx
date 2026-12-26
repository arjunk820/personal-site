import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Link-preview card for LinkedIn, iMessage, Slack, etc. Rendered once at build time. */
export default async function OpenGraphImage() {
  const avatar = await readFile(join(process.cwd(), "public/images/arjun.png"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 80,
          background: "#08080A",
          color: "#EDEDF0",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 720 }}>
          <div style={{ fontSize: 84, lineHeight: 1, letterSpacing: "-0.03em" }}>{site.name}</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#FFB84D" }}>
            {`${site.role}, ${site.company}`}
          </div>
          <div style={{ marginTop: 36, fontSize: 32, lineHeight: 1.35, color: "#A3A3AE" }}>
            {site.intro}
          </div>
        </div>
        <img
          src={`data:image/png;base64,${avatar}`}
          width={280}
          height={280}
          alt=""
          style={{ borderRadius: 24 }}
        />
      </div>
    ),
    size,
  );
}
