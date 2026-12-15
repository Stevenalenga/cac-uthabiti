import { getAllEventSlugs } from "@/lib/content/events";
import { getAllPostSlugs } from "@/lib/content/posts";
import { getAllTwgSlugs } from "@/lib/content/twgs";
import { getSiteUrl } from "@/lib/content/site";

export default function sitemap() {
  const siteUrl = getSiteUrl();
  const lastModified = new Date();

  const staticRoutes = ["", "/about", "/blog", "/events", "/twgs", "/contact"].map(
    (path) => ({
      url: `${siteUrl}${path || "/"}`,
      lastModified,
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.8,
    })
  );

  const blogRoutes = getAllPostSlugs().map((slug) => ({
    url: `${siteUrl}/blog/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const eventRoutes = getAllEventSlugs().map((slug) => ({
    url: `${siteUrl}/events/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const twgRoutes = getAllTwgSlugs().map((slug) => ({
    url: `${siteUrl}/twgs/${slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...blogRoutes, ...eventRoutes, ...twgRoutes];
}
