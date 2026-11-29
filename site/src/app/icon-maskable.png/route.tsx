import { ImageResponse } from "next/og";
import { BrandMark } from "@/components/BrandMark";

export const dynamic = "force-static";

// Maskable icons get cropped to a circle as small as 80% of the canvas; keep the glyphs well inside it.
export function GET() {
  return new ImageResponse(<BrandMark unit={56} square />, { width: 512, height: 512 });
}
