import "server-only";

import fs from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

/**
 * Renders the personalised VIP Entry Pass: the designed pass template with the
 * attendee's name and seat number written into the two blank fields.
 *
 * Template is 900×1600. Field boxes (measured from the artwork):
 *   NAME     x 219–805, y 1458–1492
 *   SEAT NO. x 219–805, y 1499–1533
 */

const PASS_WIDTH = 900;
const PASS_HEIGHT = 1600;
const FIELD_LEFT = 236;
const FIELD_WIDTH = 555;
const NAME_TOP = 1458;
const SEAT_TOP = 1499;
const FIELD_HEIGHT = 34;

const ASSET_DIR = path.join(process.cwd(), "src", "assets", "pass");

let assetsPromise: Promise<{ template: Buffer; font: Buffer }> | null = null;

function loadAssets() {
  assetsPromise ??= Promise.all([
    fs.readFile(path.join(ASSET_DIR, "pass-template.jpg")),
    fs.readFile(path.join(ASSET_DIR, "CormorantGaramond-Bold.ttf")),
  ]).then(([template, font]) => ({ template, font }));
  return assetsPromise;
}

function nameFontSize(name: string) {
  if (name.length > 44) return 18;
  if (name.length > 34) return 21;
  return 25;
}

export async function renderPass(fullName: string, seatNumber: string) {
  const { template, font } = await loadAssets();
  const name = fullName.toUpperCase();

  const field = (top: number, text: string, fontSize: number) => (
    <div
      style={{
        position: "absolute",
        left: FIELD_LEFT,
        top,
        width: FIELD_WIDTH,
        height: FIELD_HEIGHT,
        display: "flex",
        alignItems: "center",
        fontSize,
        letterSpacing: "0.04em",
        color: "#5E1216",
        overflow: "hidden",
        whiteSpace: "nowrap",
        textOverflow: "ellipsis",
      }}
    >
      {text}
    </div>
  );

  // Transparent text layer, composited onto the template with sharp.
  const overlay = new ImageResponse(
    (
      <div
        style={{
          width: PASS_WIDTH,
          height: PASS_HEIGHT,
          display: "flex",
          position: "relative",
          fontFamily: "Cormorant",
          fontWeight: 700,
        }}
      >
        {field(NAME_TOP, name, nameFontSize(name))}
        {field(SEAT_TOP, seatNumber, 26)}
      </div>
    ),
    {
      width: PASS_WIDTH,
      height: PASS_HEIGHT,
      fonts: [{ name: "Cormorant", data: font, weight: 700, style: "normal" }],
    }
  );

  const overlayPng = Buffer.from(await overlay.arrayBuffer());

  return sharp(template)
    .composite([{ input: overlayPng, top: 0, left: 0 }])
    .jpeg({ quality: 88, mozjpeg: true })
    .toBuffer();
}
