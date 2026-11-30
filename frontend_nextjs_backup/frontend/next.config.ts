import type { NextConfig } from "next";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:22005";

const nextConfig: NextConfig = {
  output: "standalone",
  async rewrites() {
    return [
      // Browser :3000/api/*  →  backend :22005/*  (strips /api)
      { source: "/api/:path*", destination: `${BACKEND}/:path*` },
      // Socket.io — no /api prefix here, backend serves it at root
      { source: "/socket.io/:path*", destination: `${BACKEND}/socket.io/:path*` },
    ];
  },
};

export default nextConfig;