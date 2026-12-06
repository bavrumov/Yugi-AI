/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false, // Prevents double rendedring of components during development, saves duplicate API call to LLM
    // Off unless `npm run dev:mobile` sets DEV_ORIGINS to this machine's IP, so a phone on the same
    // Wi-Fi can load the dev server. No effect in production.
    allowedDevOrigins: (process.env.DEV_ORIGINS ?? '').split(',').filter(Boolean),
    images: {
      domains: [],
    },
  }
  
  module.exports = nextConfig
  