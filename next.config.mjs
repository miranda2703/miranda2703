/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export so the site builds to plain HTML/CSS/JS in ./out
  // (this is what the GitHub Pages workflow expects, and it also
  // works on any static host).
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
