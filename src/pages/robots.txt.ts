import type { APIRoute } from "astro";

const body = [
  "User-agent: *",
  "Allow: /",
  "Allow: /sitemap.xml",
  "Allow: /sitemap-index.xml",
  "Allow: /llms.txt",
  "",
  "# AI-readable site overview",
  "# https://bivan.bronaxis.in/llms.txt",
  "Sitemap: https://bivan.bronaxis.in/sitemap.xml",
  "Sitemap: https://bivan.bronaxis.in/sitemap-index.xml",
  ""
].join("\n");

export const GET: APIRoute = () =>
  new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
      "X-Content-Type-Options": "nosniff"
    }
  });
