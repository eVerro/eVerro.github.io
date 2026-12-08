// @ts-check
import { defineConfig } from "astro/config";

// URLs keep the trailing slash to match the old WordPress permalinks
// (dataninjas.pl/tytul-wpisu/). Do not change without a redirect plan.
export default defineConfig({
  site: "https://dataninjas.pl",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
});
