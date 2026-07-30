import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import path from "path";

const mhWebCorePath = path.resolve(__dirname, "src/mh-web-core");

const nextConfig: NextConfig = {
  env: {
    // Maps your allowed variable name to the expected JSS key
    SITECORE_EDITING_SECRET:
      process.env.NEXT_SITECORE_EDITING_SECRET ||
      process.env.JSS_EDITING_SECRET ||
      process.env.SITECORE_EDITING_SECRET,
  },
  // Produce a standalone build (.next/standalone) so the custom
  // scripts/prepare-standalone.mjs step has output to package for deployment.
  output: "standalone",

  // Webpack aliases to resolve @mhadm/* imports to local mh-web-core sources
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@mhadm/core/globals.css": path.join(mhWebCorePath, "globals.css"),
      "@mhadm/core/server": path.join(mhWebCorePath, "server.ts"),
      "@mhadm/core": path.join(mhWebCorePath, "index.ts"),
      "@mhadm/ui-kit": path.join(mhWebCorePath, "ui-kit/src/index.ts"),
      "@mhadm/sdk-next/client": path.join(
        mhWebCorePath,
        "sdk-next/src/client.ts",
      ),
      "@mhadm/sdk-next": path.join(mhWebCorePath, "sdk-next/src/index.ts"),
      "@mhadm/utility": path.join(mhWebCorePath, "utility/src/index.ts"),
    };
    return config;
  },
  // Allow specifying a distinct distDir when concurrently running app in a container
  distDir: process.env.NEXTJS_DIST_DIR || ".next",
  outputFileTracingRoot: __dirname,

  // Enable React Strict Mode
  reactStrictMode: true,

  // Disable the X-Powered-By header. Follows security best practices.
  poweredByHeader: false,

  // Keep CI build focused on compile/type checks; lint runs as a separate step.
  eslint: {
    ignoreDuringBuilds: true,
  },

  // use this configuration to ensure that only images from the whitelisted domains
  // can be served from the Next.js Image Optimization API
  // see https://nextjs.org/docs/app/api-reference/components/image#remotepatterns
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "edge*.**",
        port: "",
      },
      {
        protocol: "https",
        hostname: "xmc-*.**",
        port: "",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "cdn.builder.io",
        port: "",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
        port: "",
      },
      {
        protocol: "https",
        hostname: "encrypted-tbn0.gstatic.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "img.youtube.com",
        port: "",
      },
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
      },
      {
        protocol: "https",
        hostname: "i.pravatar.cc",
        port: "",
      },
      {
        protocol: "https",
        hostname: "images.seekda.net",
        port: "",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        port: "",
      },
    ],
    // Disable image optimization in development to avoid upstream timeouts
    unoptimized: process.env.NODE_ENV === "development",
  },

  async headers() {
    const csp = [
      "default-src 'self'",

      // Scripts: Next.js inline + Sitecore/XM Cloud + Google Maps/YouTube embeds
      // FIX: Added https://maps.gstatic.com — Maps JS API loads runtime chunks from here,
      //      not just maps.googleapis.com. Without this, the map script bootstrap fails
      //      in XM Cloud preview mode.
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'" +
        " https://d1mj578wat5n4o.cloudfront.net" +
        " https://d35vb5cccm4xzp.cloudfront.net" +
        " https://*.sitecorecloud.io" +
        " https://feaasstatic.blob.core.windows.net" +
        " https://pages.sitecorecloud.io" +
        " https://www.google.com" +
        " https://www.gstatic.com" +
        " https://maps.googleapis.com" +
        " https://maps.gstatic.com" + // FIX: was missing, needed for Maps JS chunk loading
        " https://www.youtube.com" +
        " https://s.ytimg.com" +
        " https://cdn.jsdelivr.net" +
        " https://cdnjs.cloudflare.com",

      // Styles: XM Cloud Pages editor + form dependencies
      "style-src 'self' 'unsafe-inline' https://*.sitecorecloud.io https://cdn.jsdelivr.net",

      // API connections: Sitecore/XM Cloud + Google Maps/YouTube follow-up requests
      // FIX: Replaced specific maps.googleapis.com + maps.gstatic.com entries with
      //      https://*.googleapis.com and https://*.gstatic.com wildcards.
      //      The Maps JS API makes runtime XHR/fetch calls to many subdomains
      //      (e.g. khm.googleapis.com, cbk0.googleapis.com, roads.googleapis.com)
      //      that were all being blocked in XM Cloud preview mode.
      // FIX: Added https://maps.google.com — required for certain Maps embed requests.
      "connect-src 'self'" +
        " https://api-engage-ap.sitecorecloud.io" +
        " https://*.sitecorecloud.io" +
        " https://*.sitecoresandbox.cloud" +
        " https://feaasstatic.blob.core.windows.net" +
        " https://*.googleapis.com" + // FIX: replaces maps.googleapis.com (covers all Maps API XHR)
        " https://*.gstatic.com" + // FIX: replaces maps.gstatic.com (covers tile/asset fetches)
        " https://maps.google.com" + // FIX: was missing, needed for Maps embed requests
        " https://www.youtube.com" +
        " https://s.ytimg.com",

      // Images: XM Cloud media + runtime/demo assets used across preview and quiz flows
      // FIX: Added https://*.googleapis.com and https://*.gstatic.com wildcards.
      //      Map tiles are served from dynamic *.googleapis.com subdomains at runtime
      //      (e.g. khm0.googleapis.com, lh3.googleusercontent.com) — specific hostnames
      //      are not predictable, so wildcards are required for the map to render.
      "img-src 'self' data: blob:" +
        " https://*.sitecorecloud.io" +
        " https://*.sitecoresandbox.cloud" +
        " https://*.sitecorecontenthub.cloud" +
        " https://images.unsplash.com" +
        " https://cdn.builder.io" +
        " https://placehold.co" +
        " https://encrypted-tbn0.gstatic.com" +
        " https://picsum.photos" +
        " https://i.pravatar.cc" +
        " https://images.seekda.net" +
        " https://res.cloudinary.com" +
        " https://*.googleapis.com" + // FIX: replaces maps.googleapis.com (covers all map tile subdomains)
        " https://*.gstatic.com" + // FIX: replaces maps.gstatic.com (covers map UI assets)
        " https://i.ytimg.com" +
        " https://img.youtube.com" +
        " https://s.ytimg.com" +
        " https://api.qrserver.com",

      // Media: XM Cloud hosted videos/audio
      "media-src 'self' https://*.sitecorecloud.io https://*.sitecoresandbox.cloud https://*.sitecorecontenthub.cloud",

      // Fonts
      "font-src 'self' data: https://*.sitecorecloud.io",

      // Who can embed this site (XM Cloud editor iframes it)
      "frame-ancestors 'self' https://*.sitecorecloud.io https://*.sitecore.io",

      // Iframes this site loads (Content Hub picker + reCAPTCHA + YouTube player + map embed)
      "frame-src 'self' https://*.sitecorecloud.io https://*.sitecoresandbox.cloud https://www.google.com https://maps.google.com https://recaptcha.google.com https://www.youtube.com https://www.youtube-nocookie.com",
    ].join("; ");

    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: csp,
          },
        ],
      },
    ];
  },

  // use this configuration to serve the sitemap.xml and robots.txt files from the API route handlers
  rewrites: async () => {
    return [
      // Rewrite /th to /th-TH content (URL stays as /th in browser)
      {
        source: "/th",
        destination: "/th-TH",
      },
      {
        source: "/th/:path*",
        destination: "/th-TH/:path*",
      },
      // Existing rewrites
      {
        source: "/sitemap:id([\\w-]{0,}).xml",
        destination: "/api/sitemap",
        locale: false,
      },
      {
        source: "/robots.txt",
        destination: "/api/robots",
        locale: false,
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
