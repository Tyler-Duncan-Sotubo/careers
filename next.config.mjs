/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
    domains: [
      "centa-hr.s3.eu-west-3.amazonaws.com",
      "centa-hr.s3.amazonaws.com",
    ],
  },
};

export default nextConfig;
