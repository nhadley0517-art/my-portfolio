import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  devIndicators: false,
  // .mdx is content-only here — posts are imported into the writing section
  // rather than becoming routes, so pageExtensions stays untouched.
  async rewrites() {
    return [
      { source: "/real", destination: "/real/index.html" },
      { source: "/real/", destination: "/real/index.html" },
    ];
  },
  // The Reason concept is unlisted: sent privately, never indexed. The page
  // sets its own robots meta; these cover the prototype and the images too.
  async headers() {
    const noindex = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];
    return [
      { source: "/reason", headers: noindex },
      { source: "/reason-prototype/:path*", headers: noindex },
      { source: "/reason-assets/:path*", headers: noindex },
    ];
  },
};

export default createMDX()(nextConfig);
