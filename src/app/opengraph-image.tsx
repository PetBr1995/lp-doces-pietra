import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logoBuffer = await readFile(join(process.cwd(), "public/logo-doces-da-pietra.jpg"));
  const logoBase64 = logoBuffer.toString("base64");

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
          color: "#4a1f0a",
          background:
            "radial-gradient(ellipse 65% 55% at 50% 35%, rgba(244, 166, 184, 0.45), transparent 75%), linear-gradient(180deg, #fff7ef 0%, #fdebf0 100%)",
        }}
      >
        <img
          src={`data:image/jpeg;base64,${logoBase64}`}
          width={180}
          height={180}
          style={{
            borderRadius: "90px",
            border: "4px solid #c9924a",
          }}
          alt=""
        />
        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 72,
            fontWeight: 700,
            letterSpacing: -1,
            color: "#4a1f0a",
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 8,
            fontSize: 32,
            fontStyle: "italic",
            color: "#c23b5a",
          }}
        >
          {site.slogan}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 12,
            fontSize: 26,
            color: "#7a5140",
          }}
        >
          Bolos caseiros, pudim, empadão e delícias de Natal em Manaus - AM
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 32,
            paddingTop: 12,
            paddingBottom: 12,
            paddingLeft: 36,
            paddingRight: 36,
            borderRadius: 999,
            background: "#c23b5a",
            color: "#ffffff",
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          {`Peça pelo WhatsApp: ${site.phone}`}
        </div>
      </div>
    ),
    size,
  );
}
