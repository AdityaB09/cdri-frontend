/** @type {import('next').NextConfig} */
const backend = (process.env.NEXT_PUBLIC_BACKEND_URL || "https://cdri-backend.onrender.com").replace(/\/+$/, "");
const nextConfig = {
  async rewrites() { return [{source: "/engine/health", destination: backend + "/health"}]; },
  reactStrictMode: true,
  poweredByHeader: false,
  output: "standalone",
};

export default nextConfig;
