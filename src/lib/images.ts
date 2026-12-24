import { getImage } from "astro:assets";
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
