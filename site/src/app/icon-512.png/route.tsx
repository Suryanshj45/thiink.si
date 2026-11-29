import { ImageResponse } from "next/og";
import { BrandMark } from "@/components/BrandMark";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(<BrandMark unit={74} />, { width: 512, height: 512 });
}
