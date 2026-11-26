import type { NextConfig } from "next";

/**
 * URL prefix for hosting under a sub-path (GitHub Pages project sites:
 * https://user.github.io/imperial-order/). Build with
 * NEXT_PUBLIC_BASE_PATH=/imperial-order; leave it unset for local
 * development or a root domain. Stored HTML and plain <img> sources get the
 * same prefix through src/lib/base-path.ts.
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  // Static files only (out/): the site is hosted where there is no server.
  output: "export",
  reactStrictMode: true,
  poweredByHeader: false,
  // WordPress URLs end in a slash; keep them identical so old links still resolve.
  trailingSlash: true,
  ...(basePath ? { basePath } : {}),
};

export default nextConfig;
