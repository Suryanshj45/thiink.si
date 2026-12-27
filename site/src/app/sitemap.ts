import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "daily", priority: 1 },
    { url: `${site.url}/arena/`, changeFrequency: "daily", priority: 0.9 },
    { url: `${site.url}/manifesto/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/privacy/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/rules/`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${site.url}/signup/`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
