import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";

/** Public marketing pages are fair game; the signed-in app and login stay out of search indexes. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/home", "/login", "/review", "/interview", "/pitch", "/streak", "/lessons", "/auth/", "/logo", "/seasons"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
