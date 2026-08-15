import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Next's SWC minifier rewrites Cesium's inlined WebAssembly payload — a
  // string literal of raw binary — into a template literal, where the `\0`
  // bytes become illegal octal escapes. The whole Cesium chunk then fails to
  // parse and the globe never boots. Only reproduces in production builds;
  // `--webpack` hits it too, since both pipelines minify with SWC.
  experimental: { turbopackMinify: false },
};

export default nextConfig;
