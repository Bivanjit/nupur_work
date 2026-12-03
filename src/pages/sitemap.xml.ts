import type { APIRoute } from "astro";
import { projects } from "../data/projects";

const SITE = "https://bivan.bronaxis.in";

const staticRoutes = [
  "/",
  "/about/",
  "/teaching/",
  "/achievements/",
  "/ventures/",
  "/work/",
  "/contact/",
  "/sitemap/"
];

const urls = [
  ...staticRoutes,
  ...projects.map((project) => `/work/${project.slug}/`),
  "/Bivanjit_Paul_Professional_Resume.pdf"
];

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export const GET: APIRoute = () => {
  const uniqueUrls = [...new Set(urls)].sort((a, b) => {
    if (a === "/") return -1;
    if (b === "/") return 1;
    return a.localeCompare(b);
  });

  const body = `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    uniqueUrls.map((path) => `  <url><loc>${escapeXml(new URL(path, SITE).toString())}</loc></url>`).join("\n") +
    `\n</urlset>\n`;

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "X-Content-Type-Options": "nosniff"
    }
  });
};
