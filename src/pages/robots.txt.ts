import type { APIRoute } from "astro";

const body = [
  "User-agent: *",
  "Allow: /",
  "",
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
