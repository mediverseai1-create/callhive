// Plain ESM on purpose: a TypeScript config needs a compile step that fails on
// hosts (such as Hostinger) where the native SWC binary cannot load.
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
