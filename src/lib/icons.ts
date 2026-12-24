import sharp from "sharp";

const LOGO_PATH = "src/assets/images/logo/logo.png"

// MUST match the --site-color-page in tokens.css
export const ICON_BACKGROUND = "#f3f1eb";

export async function renderAppleIcon() {
  const png = await sharp(LOGO_PATH)
    .resize(180, 180)
    .flatten({ background: ICON_BACKGROUND })
    .png()
    .toBuffer();

  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
}

export async function renderFavicon() {
  const size = 48;
  const png = await sharp(LOGO_PATH).resize(size, size).png().toBuffer();

  const header = new DataView(new ArrayBuffer(22));
  header.setUint16(2, 1, true); // file type: icon
  header.setUint16(4, 1, true); // number of images
  header.setUint8(6, size); // width
  header.setUint8(7, size); // height
  header.setUint16(10, 1, true); // color planes
  header.setUint16(12, 32, true); // bits per pixel
  header.setUint32(14, png.length, true); // size of the PNG
  header.setUint32(18, 22, true); // where the PNG starts

  return new Response(new Blob([header, new Uint8Array(png)]), { headers: { "Content-Type": "image/x-icon" }, });
}
