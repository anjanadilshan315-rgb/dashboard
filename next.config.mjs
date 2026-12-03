/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep verification builds separate when a local dev server is running.
  distDir: process.env.NEXT_DIST_DIR || '.next',
};

export default nextConfig;
