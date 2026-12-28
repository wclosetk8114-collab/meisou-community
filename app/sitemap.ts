import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site";
import { q } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const pages: MetadataRoute.Sitemap = [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE.url}/media`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${SITE.url}/course`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/bansou`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE.url}/challenge`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE.url}/try`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE.url}/join-free`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
  ];
  const posts = await q<any>(
    "select id, created_at from meisou.posts where kind in ('article','radio') and published order by created_at desc"
  ).catch(() => []);
  for (const p of posts) {
    pages.push({
      url: `${SITE.url}/media/${p.id}`,
      lastModified: p.created_at ? new Date(p.created_at) : now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }
  return pages;
}
