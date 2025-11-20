import type { NextConfig } from "next";

const defaultAllowedDevOrigins = [
  'localhost',
  '127.0.0.1',
  '192.168.0.199',   // your LAN IP
];

const envAllowed = process.env.ALLOWED_DEV_ORIGINS
  ? process.env.ALLOWED_DEV_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean)
  : [];

const nextConfig: NextConfig = {
  reactCompiler: true,

  allowedDevOrigins: envAllowed.length > 0
    ? envAllowed
    : defaultAllowedDevOrigins,
};

if (process.env.NODE_ENV !== 'production') {
  console.log('next.config: allowedDevOrigins =', nextConfig.allowedDevOrigins);
}

export default nextConfig;

