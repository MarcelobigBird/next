// next.config.js (ES module)
/** @type {import('next').NextConfig} */
const nextConfig = {
  compiler: {
    styledComponents: {
      ssr: true,
      displayName: true,
      pure: true,
    },
  },
};

export default nextConfig;  // ← Use export em vez de module.exports