import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { companies, companyQuestions } from "@/content/companies";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${site.url}/`, changeFrequency: "daily", priority: 1 },
    { url: `${site.url}/arena/`, changeFrequency: "daily", priority: 0.9 },
    { url: `${site.url}/companies/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${site.url}/companies/mock/`, changeFrequency: "weekly", priority: 0.7 },
    ...companies.map((c) => ({ url: `${site.url}/companies/${c.slug}/`, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...companyQuestions.map((q) => ({ url: `${site.url}/companies/question/${q.id}/`, changeFrequency: "monthly" as const, priority: 0.6 })),
    { url: `${site.url}/manifesto/`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/privacy/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${site.url}/rules/`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${site.url}/signup/`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
