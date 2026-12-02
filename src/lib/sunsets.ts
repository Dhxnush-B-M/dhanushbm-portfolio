import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { data } from "@/data/data";

export interface SunsetPhoto {
  src: string;
  alt: string;
  isLandscape?: boolean;
  /** Tiny base64 preview used as next/image's blur placeholder. */
  blurDataURL?: string;
}

const IMAGE_RE = /\.(webp|jpe?g|png|avif|svg)$/i;

/**
 * Generates a tiny blurred base64 preview and checks image orientation
 * so cards in the gallery keep their natural aspect ratio.
 */
async function inspectImage(
  file: string,
): Promise<{ blurDataURL?: string; isLandscape: boolean }> {
  if (/\.svg$/i.test(file)) return { isLandscape: false };
  try {
    const img = sharp(file).rotate();
    const meta = await img.metadata();
    const isLandscape = (meta.width ?? 0) > (meta.height ?? 0);
    const buffer = await img
      .resize(16, 16, { fit: "inside" })
      .webp({ quality: 40 })
      .toBuffer();
    return {
      blurDataURL: `data:image/webp;base64,${buffer.toString("base64")}`,
      isLandscape,
    };
  } catch {
    return { isLandscape: false };
  }
}

/**
 * Lists every image in public/sunsets at build time.
 * Alt text comes from the curated list in data.tsx when available.
 */
export async function getSunsetPhotos(): Promise<SunsetPhoto[]> {
  const dir = path.join(process.cwd(), "public", "sunsets");
  let files: string[] = [];
  try {
    files = fs.readdirSync(dir);
  } catch {
    return [];
  }
  return Promise.all(
    files
      .filter((file) => IMAGE_RE.test(file))
      .sort()
      .map(async (file) => {
        const src = `/sunsets/${file}`;
        const curated = data.sunsets.find((photo) => photo.src === src);
        const { blurDataURL, isLandscape } = await inspectImage(
          path.join(dir, file),
        );
        return {
          src,
          alt: curated?.alt ?? "Gallery image",
          isLandscape,
          blurDataURL,
        };
      }),
  );
}
