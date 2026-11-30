const sitemap = "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n  <url><loc>https://bivan.bronaxis.in/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/ronin-protocol/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/bivqa-os/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/bivan-exe/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/ai-ops-triage/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/project-kavach/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/work/ra-1/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/ventures/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/teaching/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/about/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n  <url><loc>https://bivan.bronaxis.in/contact/</loc><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>";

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
