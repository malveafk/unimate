import type { MetadataRoute } from "next";
import { listUniversities } from "../utils/universities";
import { news } from "./data/news";

// Same origin as metadataBase in app/layout.tsx.
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://www.4uni.online";

// The pages a search engine should know about. The university and programme
// pages matter most: nothing but this file lists all of them in one place.
//
// Left out on purpose:
//   /universities/<id>/apply  one guide per university built from the same
//                             template and the same data as the university page;
//   /hub, /quiz/result        marked noindex in their layouts;
//   /account, /admin, /auth   private (also disallowed in robots.ts).
const STATIC_ROUTES = [
  "/",
  "/universities",
  "/apply",
  "/compare",
  "/careers",
  "/quiz",
  "/housing",
  "/housing/post-listing",
  "/news",
  "/chat",
  "/about",
  "/contact",
  "/pricing",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const universities = listUniversities();
  const paths = [
    ...STATIC_ROUTES,
    ...universities.map((uni) => `/universities/${uni.id}`),
    ...universities.flatMap((uni) => uni.bachelors.map((b) => `/universities/${uni.id}/${b.id}`)),
    ...news.map((item) => `/news/${item.id}`),
  ];
  return paths.map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
