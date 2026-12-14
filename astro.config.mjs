import { defineConfig } from "astro/config";

export default defineConfig({
  // Served from the root of the custom domain. Canonical, og:url and
  // og:image are built from this, so it must be the address people visit.
  site: process.env.SITE_URL || "https://synth.absmach.eu",
  base: "/",
  output: "static",
  devToolbar: { enabled: false },
  build: {
    format: "directory",
  },
});
