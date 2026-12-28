import type { NextConfig } from "next";
import { blogPosts } from "./data/blog-posts";
import { cabins } from "./data/cabins";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Cabin photo galleries are served from OwnerRez's image CDN.
      { protocol: "https", hostname: "uc.orez.io", pathname: "/i/**" },
      // Images/video uploaded through the admin panel are served from its
      // /api/media proxy.
      { protocol: "https", hostname: "admin.weblaucher.com", pathname: "/api/media/**" },
    ],
  },
  // Keep links to the old OwnerRez-hosted site working (search engines, emails, OwnerRez widgets).
  // Query strings such as ?or_arrival=…&or_departure=… are carried over and prefill the dates.
  async redirects() {
    return [
      // Permanent bare-domain -> www redirect (Coolify's own www redirect is only temporary).
      { source: "/:path*", has: [{ type: "host", value: "vacaytothesmokies.com" }], destination: "https://www.vacaytothesmokies.com/:path*", permanent: true },
      // "Blog" became the Smoky Mountain Guide; old /blog URLs (including the original OwnerRez post slugs) still work.
      ...blogPosts.map((p) => ({ source: `/blog/${p.legacySlug}`, destination: `/smoky-mountain-guide/${p.slug}`, permanent: true })),
      { source: "/blog", destination: "/smoky-mountain-guide", permanent: true },
      { source: "/blog/:slug", destination: "/smoky-mountain-guide/:slug", permanent: true },
      ...cabins.map((c) => ({ source: c.legacyPath, destination: `/cabins/${c.slug}`, permanent: true })),
      { source: "/holdover-orp5b7805ax", destination: "/cabins", permanent: true },
      { source: "/properties", destination: "/cabins", permanent: true },
      { source: "/book", destination: "/cabins", permanent: true },
      // Booking and payment now finish in OwnerRez's secure checkout.
      { source: "/checkout", destination: "/cabins", permanent: false },
      // The old on-site confirmation page; guests now see OwnerRez's own confirmation.
      { source: "/booking/confirmed", destination: "/", permanent: false },
      { source: "/map", destination: "/cabins", permanent: true },
      { source: "/privacypolicy-573991779", destination: "/policies", permanent: true },
    ];
  },
};

export default nextConfig;
