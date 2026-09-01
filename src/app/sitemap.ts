import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/constants";
import { LIVE_STREAMS } from "@/lib/live-streams";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/application-and-installation-videos`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/before-and-after-transformations`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/homeowner-education-videos`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/installer-training-and-equipment-videos`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${SITE_URL}/live`, changeFrequency: "weekly", priority: 0.8 },
    ...LIVE_STREAMS.map((stream) => ({
      url: `${SITE_URL}/live/${stream.slug}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    { url: `${SITE_URL}/get-matched`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/about`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/blog`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const blogPages: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
