/** @type {import('next').NextConfig} */
const nextConfig = {
  // ESLint is not installed in this project, so skip the lint step of `next build`.
  eslint: { ignoreDuringBuilds: true },
}

export default nextConfig
