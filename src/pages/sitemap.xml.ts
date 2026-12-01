import type { APIRoute } from "astro";
import { projects } from "../data/projects";

const site = "https://bivan.bronaxis.in";
const staticRoutes = [
  "/",
  "/work/",
  "/ventures/",
  "/teaching/",
  "/achievements/",
  "/about/",
  "/contact/",
  "/sitemap/"
];

const urls = [
  ...staticRoutes,
  ...projects.map((project) => `/work/${project.slug}/`)
];

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((path) => `  <url><loc>${escapeXml(new URL(path, site).toString())}</loc></url>`).join("\n")}
</urlset>`;

export const GET: APIRoute = () =>
  new Response(sitemap, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "X-Content-Type-Options": "nosniff"
    }
  });
