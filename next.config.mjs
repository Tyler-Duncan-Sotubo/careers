import path from "node:path";
import { fileURLToPath } from "node:url";

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pin the workspace root, as the other CentaHR sites do: a stray lockfile
  // in the home directory otherwise makes Turbopack take the whole home
  // folder as the project.
  turbopack: {
    root: path.dirname(fileURLToPath(import.meta.url)),
  },

  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: "https", hostname: "centa-hr.s3.eu-west-3.amazonaws.com" },
      { protocol: "https", hostname: "centa-hr.s3.amazonaws.com" },
    ],
  },
};

export default nextConfig;
