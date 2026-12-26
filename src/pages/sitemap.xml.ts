import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { SITE_UPDATED, SITE_URL } from "../data/site";
import { servicePages } from "../data/service-pages";
import { sortInsights } from "../lib/insights";
import { agents } from "../data/agents";

const escapeXml = (value: string) =>
  value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

export const GET: APIRoute = async () => {
  const [work, insights] = await Promise.all([
    getCollection("work"),
    getCollection("insights"),
  ]);
  const entries = work.sort((a, b) => a.data.order - b.data.order);
  const urls = [
    { path: "/", lastmod: SITE_UPDATED, priority: "1.0" },
    { path: "/resume", lastmod: SITE_UPDATED, priority: "0.9" },
    { path: "/insights", lastmod: SITE_UPDATED, priority: "0.9" },
    { path: "/agents", lastmod: SITE_UPDATED, priority: "0.9" },
    ...agents.map((agent) => ({ path: `/agents/${agent.slug}`, lastmod: SITE_UPDATED, priority: "0.8" })),
    ...sortInsights(insights).map((entry) => ({
      path: `/insights/${entry.id}`,
      lastmod: entry.data.updated.toISOString().slice(0, 10),
      priority: "0.8",
    })),
    ...entries.map((entry) => ({
      path: `/work/${entry.id}`,
      /* Each case study carries its own verification date. Repeating one
         site-wide date across every URL tells a crawler nothing about which
         page is worth fetching again. */
      lastmod: entry.data.lastVerified.toISOString().slice(0, 10),
      priority: entry.data.tier === "flagship" ? "0.9" : "0.8",
    })),
    ...servicePages.map((service) => ({
      path: `/services/${service.slug}`,
      lastmod: SITE_UPDATED,
      priority: "0.9",
    })),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ path, lastmod, priority }) => `  <url>
    <loc>${escapeXml(new URL(path, SITE_URL).href)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new Response(body, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
};
