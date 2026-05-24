import type { NextConfig } from "next";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  basePath,
  allowedDevOrigins: ["vscode.flowwork.cloud"],
  ...(isDev && {
    headers: async () => [
      {
        source: "/_next/static/chunks/:path*",
        headers: [{ key: "Cache-Control", value: "no-store, must-revalidate" }],
      },
    ],
  }),
};

export default nextConfig;
