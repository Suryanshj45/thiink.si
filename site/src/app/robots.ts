import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Signed-in / token-bearing surfaces. Public pages (/, /arena/,
      // /manifesto/, /rules/, /privacy/, /signin/, /signup/, round overviews
      // and standings) stay crawlable; these also carry noindex metadata.
      disallow: ["/admin/", "/auth/", "/check/", "/onboarding/", "/round/set/", "/round/solve/"],
    },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
