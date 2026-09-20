import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.akerkaou.org";

  const newsArticles = [
    { slug: "school-supplies-distribution", priority: 0.9, changeFrequency: "monthly" as const, lastModified: new Date("2026-09-01") },
    { slug: "road-paving-oussilat", priority: 0.9, changeFrequency: "monthly" as const, lastModified: new Date("2026-03-01") },
    { slug: "mosque-lighting-maintenance", priority: 0.9, changeFrequency: "monthly" as const, lastModified: new Date("2026-03-01") },
    { slug: "lamps-replacement", priority: 0.8, changeFrequency: "monthly" as const, lastModified: new Date("2026-03-01") },
    { slug: "ramadan-basket", priority: 0.8, changeFrequency: "monthly" as const, lastModified: new Date("2026-03-01") },
    { slug: "road-repair-ait-tabia", priority: 0.8, changeFrequency: "monthly" as const, lastModified: new Date("2026-02-09") },
    { slug: "road-repair-ntourirt-indali", priority: 0.8, changeFrequency: "monthly" as const, lastModified: new Date("2026-02-22") },
    { slug: "celebrating-young-talent", priority: 0.8, changeFrequency: "monthly" as const, lastModified: new Date("2024-09-18") },
  ];

  const newsEntries: MetadataRoute.Sitemap = newsArticles.map((article) => ({
    url: `${baseUrl}/news/${article.slug}`,
    lastModified: article.lastModified,
    changeFrequency: article.changeFrequency,
    priority: article.priority,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1.0,
    },
    ...newsEntries,
  ];
}
