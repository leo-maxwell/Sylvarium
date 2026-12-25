import { getImage } from "astro:assets";
import { ICON_BACKGROUND } from "./icons";
import type { ImageMetadata } from "astro";

export async function prepareBannerImage(source: ImageMetadata) {
  const image = await getImage({
    src: source,
    format: "webp",
  });

  return {
    src: image.src,
    width: image.attributes.width as number,
    height: image.attributes.height as number,
    type: "image/webp",
  };
}

export async function prepareIcon(
  source: ImageMetadata,
  size: number,
  background?: string
) {
  const image = await getImage({
    src: source,
    width: size,
    height: size,
    format: "png",
    background,
  });
  return { src: image.src, sizes: `${size}x${size}` };
}

export async function preparePreviewImage(
  source: ImageMetadata,
) {
  const image = await getImage({
    src: source,
    width: 1200,
    height: 630,
    format: "jpeg",
    fit: "cover",
    background: ICON_BACKGROUND
  })
  return { src: image.src, width: 1200, height: 630 };
}
