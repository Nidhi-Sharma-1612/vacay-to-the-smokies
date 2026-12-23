import type { MetadataRoute } from "next";
import { cabins } from "@/data/cabins";
import { hiddenGems } from "@/data/hidden-gems";
import { site } from "@/data/site";
import { getPosts } from "@/lib/blog-cms";

/**
 * /sitemap.xml: the main pages, every cabin, the Hidden Gems pages (including the coming-soon
 * Jade and Diamond Forest previews) and every published guide, all as clean https://www URLs.
 * Search results with dates/guests, the booking confirmation and anything with tracking
 * parameters are deliberately left out. Guides come from the admin panel, so new ones appear
 * here automatically.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => `${site.url}${path}`;
  const posts = await getPosts();

  const pages: MetadataRoute.Sitemap = [
    { url: url("/"), changeFrequency: "weekly", priority: 1 },
    { url: url("/cabins"), changeFrequency: "weekly", priority: 0.9 },
    { url: url("/specials"), changeFrequency: "weekly", priority: 0.8 },
    { url: url("/hidden-gems"), changeFrequency: "monthly", priority: 0.7 },
    { url: url("/reviews"), changeFrequency: "weekly", priority: 0.6 },
    { url: url("/smoky-mountain-guide"), changeFrequency: "weekly", priority: 0.6 },
    { url: url("/contact"), changeFrequency: "yearly", priority: 0.5 },
    { url: url("/smokies-circle"), changeFrequency: "yearly", priority: 0.4 },
    { url: url("/policies"), changeFrequency: "yearly", priority: 0.3 },
  ];
  const cabinPages: MetadataRoute.Sitemap = cabins.map((c) => ({ url: url(`/cabins/${c.slug}`), changeFrequency: "weekly", priority: 0.9 }));
  // Open Hidden Gems already appear as cabin pages; only the coming-soon previews have their own page.
  const gemPages: MetadataRoute.Sitemap = hiddenGems
    .filter((g) => g.href.startsWith("/hidden-gems/"))
    .map((g) => ({ url: url(g.href), changeFrequency: "monthly", priority: 0.5 }));
  const guidePages: MetadataRoute.Sitemap = posts.map((p) => ({
    url: url(`/smoky-mountain-guide/${p.slug}`),
    lastModified: p.publishedAt ? new Date(p.publishedAt) : undefined,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...cabinPages, ...gemPages, ...guidePages];
}
