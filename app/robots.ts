import type { MetadataRoute } from "next";

// Same origin as metadataBase in app/layout.tsx.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.4uni.online";

// Everything is open to search engines except what is personal or internal:
// the account and admin pages, the sign-in plumbing under /auth, and the API.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/account", "/auth/", "/api/"] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
