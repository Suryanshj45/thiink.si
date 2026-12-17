import type { NextConfig } from "next";

// Decision app for app.thiink.si. Unlike site/ (static export), this app needs
// server API routes for council generation, so it is NOT a static export.
// Cloudflare deployment target: Pages + Workers (via OpenNext or equivalent
// adapter — TODO: confirm adapter at deploy time, see README).
const nextConfig: NextConfig = {};

export default nextConfig;
