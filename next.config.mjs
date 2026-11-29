/** @type {import('next').NextConfig} */
const nextConfig = {
  // A fully static site: every page, including the author and topic pages, is prerendered to HTML.
  output: 'export',
  trailingSlash: false,
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
