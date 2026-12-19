import type { NextConfig } from "next";

// Tüm yanıtlara eklenen güvenlik başlıkları.
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // Panel ve API yanıtları arama motorlarında görünmesin, önbelleğe alınmasın.
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
        ],
      },
      { source: "/api/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
    ];
  },
  // Eski Wix sitesinden kalan ve Google'da indeksli URL'ler. Hizmet adresleri
  // (/hizmetler/<slug>) hizmet başlığından üretilir ve başlık değişse de sabit kalır.
  async redirects() {
    return [
      { source: "/hakkimizda", destination: "/#hakkimizda", permanent: true },
      { source: "/insaat", destination: "/hizmetler/anahtar-teslim-insaat", permanent: true },
      { source: "/blog", destination: "/", permanent: true },
      { source: "/blog-1/:path*", destination: "/", permanent: true },
      { source: "/post/:path*", destination: "/", permanent: true },
      { source: "/bgkky", destination: "/hizmetler/akustik-rapor", permanent: true },
      { source: "/magaza", destination: "/", permanent: true },
      { source: "/sinemgokten", destination: "/#hakkimizda", permanent: true },
      { source: "/iletisim", destination: "/#iletisim", permanent: true },
    ];
  },
};

export default nextConfig;
