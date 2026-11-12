import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "stonehouseschipshop.co.uk" }],
        destination: "https://www.stonehouseschipshop.co.uk/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
