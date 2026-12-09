import type { MetadataRoute } from "next";
import { site } from "@/data/site";

/** /robots.txt, exactly as the owner's SEO team specified: allow everything and point to the sitemap. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
