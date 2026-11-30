import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  site: "https://bivan.bronaxis.in",
  output: "static",
  integrations: [sitemap({ serialize(item) { item.priority = 1.0; return item; } })],
  vite: {
    plugins: [tailwindcss()]
  }
});