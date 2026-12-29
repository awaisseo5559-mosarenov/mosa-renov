import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 82] },
  // Une seule adresse publique : l'adresse Vercel renvoie vers le domaine.
  async redirects() {
    const has = [{ type: "host" as const, value: "mosa-renov.vercel.app" }];
    return [
      { source: "/", has, destination: "https://mosarenov.fr/", permanent: true },
      { source: "/:path*/", has, destination: "https://mosarenov.fr/:path*/", permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/images/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, stale-while-revalidate=86400" }],
      },
    ];
  },
};

export default nextConfig;
