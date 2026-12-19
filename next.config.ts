import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A self-contained server.js for the Docker image (see Dockerfile).
  output: "standalone",

  // The site is a single page: the old pages and the old resume URL point at it.
  async redirects() {
    return [
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/projects", destination: "/#projects", permanent: true },
      { source: "/hobbies", destination: "/#hobbies", permanent: true },
      // public/files/ held only the dated resume PDF.
      { source: "/files/:path*", destination: "/curriculo.pdf", permanent: true },
    ];
  },
};

export default nextConfig;
