import fs from "node:fs";
import path from "node:path";
import { GALLERY_SLOTS, type GallerySlot } from "@/config/event";

export interface ResolvedGalleryItem extends GallerySlot {
  resolvedSrc: string | null;
  isCustomUpload: boolean;
}

const SUPPORTED_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp", ".avif"];

/**
 * Resolves gallery items from `public/images/gallery/`.
 * Dropping `glimpse-1.jpg` .. `glimpse-6.jpg` (or .png/.webp) into
 * `public/images/gallery/` automatically replaces the slot preview.
 */
export function getResolvedGalleryItems(): ResolvedGalleryItem[] {
  const galleryDir = path.join(process.cwd(), "public", "images", "gallery");

  return GALLERY_SLOTS.map((slot) => {
    let customSrc: string | null = null;

    for (const ext of SUPPORTED_EXTENSIONS) {
      const candidate = path.join(galleryDir, `${slot.baseFilename}${ext}`);
      if (fs.existsSync(candidate)) {
        customSrc = `/images/gallery/${slot.baseFilename}${ext}`;
        break;
      }
    }

    return {
      ...slot,
      resolvedSrc: customSrc ?? slot.fallbackImage ?? null,
      isCustomUpload: Boolean(customSrc),
    };
  });
}
