const sitemap = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n  <url><loc>https://bivan.bronaxis.in/</loc><lastmod>2026-12-01</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/</loc><lastmod>2026-12-01</lastmod><changefreq>weekly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/ronin-protocol/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/bivqa-os/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/bivan-exe/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/ai-ops-triage/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/project-kavach/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/ra-1/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/ventures/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/teaching/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/achievements/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/about/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/contact/</loc><lastmod>2026-12-01</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>";

export const prerender = true;

export function GET() {
  return new Response(sitemap, {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600"
    }
  });
}
