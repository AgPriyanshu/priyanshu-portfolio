import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";

// The source is an AI-upscaled portrait carrying a sparkle watermark in the
// bottom-right corner. Cropping to a face-centered square removes it entirely.
const SOURCE = process.argv[2];
const OUT_DIR = path.resolve("public");

// Face-centered square in source coordinates (source is 1952x2160). Sized so a
// circular mask still clears the top of the head, and the bottom edge stays
// well above the watermark.
const CROP = { left: 170, top: 120, width: 1600, height: 1600 };
// Largest CSS render is 20rem (320px); 720 covers that at 2x DPR with headroom.
const RENDERED = 720;

async function main() {
  await mkdir(OUT_DIR, { recursive: true });

  const base = sharp(SOURCE)
    .extract(CROP)
    .resize(RENDERED, RENDERED, { fit: "cover" });

  await base
    .clone()
    .webp({ quality: 88 })
    .toFile(path.join(OUT_DIR, "priyanshu-agarwal.webp"));

  await base
    .clone()
    .jpeg({ quality: 88, mozjpeg: true })
    .toFile(path.join(OUT_DIR, "priyanshu-agarwal.jpg"));

  console.log(`Wrote headshot ${RENDERED}x${RENDERED} (webp + jpg) to ${OUT_DIR}`);
}

main();
