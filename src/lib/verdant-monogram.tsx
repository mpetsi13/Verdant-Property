import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

const BACKGROUND = "#F4F2EE";
const FOREGROUND = "#0F1115";

const fontPath = path.join(
  process.cwd(),
  "src/assets/fonts/playfair-display-regular.ttf",
);

export async function createVerdantMonogram(size: number) {
  const fontData = await readFile(fontPath);

  return new ImageResponse(
    (
      <div
        style={{
          background: BACKGROUND,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          border: `${Math.max(2, Math.round(size * 0.06))}px solid ${FOREGROUND}`,
          boxSizing: "border-box",
        }}
      >
        <span
          style={{
            color: FOREGROUND,
            fontSize: Math.round(size * 0.68),
            fontFamily: "Playfair Display",
            fontWeight: 400,
            lineHeight: 1,
            marginTop: Math.round(size * 0.02),
          }}
        >
          V
        </span>
      </div>
    ),
    {
      width: size,
      height: size,
      fonts: [
        {
          name: "Playfair Display",
          data: fontData,
          style: "normal",
          weight: 400,
        },
      ],
    },
  );
}
