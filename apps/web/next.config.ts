import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  serverExternalPackages: ["postgres"],
  async headers() {
    return [
      // Nadie mete el sitio entero dentro de otra página (y lo hace pasar por propio)…
      { source: "/:path*", headers: [{ key: "Content-Security-Policy", value: "frame-ancestors 'self'" }] },
      // …salvo la versión hecha para eso, que lleva el link al sitio. La última regla que coincide gana.
      { source: "/:slug/embed", headers: [{ key: "Content-Security-Policy", value: "frame-ancestors *" }] },
    ];
  },
};

export default nextConfig;
