import { ImageResponse } from "next/og";
import { BrandMark } from "@/components/BrandMark";

export const dynamic = "force-static";

/**
 * Browsers and crawlers request /favicon.ico by default even when a PNG
 * icon is declared. Serve a real ICO container (PNG-compressed entry,
 * supported since Windows Vista) wrapping the same 32x32 mark as
 * /favicon-32.png, instead of 404ing.
 */
export async function GET() {
  const png = new Uint8Array(
    await new ImageResponse(<BrandMark unit={5} />, { width: 32, height: 32 }).arrayBuffer(),
  );
  const header = new DataView(new ArrayBuffer(6 + 16));
  header.setUint16(0, 0, true); // reserved
  header.setUint16(2, 1, true); // type: icon
  header.setUint16(4, 1, true); // one image
  header.setUint8(6, 32); // width
  header.setUint8(7, 32); // height
  header.setUint8(8, 0); // palette colours
  header.setUint8(9, 0); // reserved
  header.setUint16(10, 1, true); // colour planes
  header.setUint16(12, 32, true); // bits per pixel
  header.setUint32(14, png.byteLength, true);
  header.setUint32(18, 6 + 16, true); // offset of PNG data
  const body = new Uint8Array(6 + 16 + png.byteLength);
  body.set(new Uint8Array(header.buffer), 0);
  body.set(png, 6 + 16);
  return new Response(body, {
    headers: { "Content-Type": "image/x-icon", "Cache-Control": "public, max-age=86400" },
  });
}
