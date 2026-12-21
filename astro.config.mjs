// abap2UI5 Insights - the essays as a site of their own, published by
// GitHub Pages at https://abap2ui5.github.io/docs-insights/
// (.github/workflows/pages.yml). One of the abap2UI5 family of sites: its own
// repository, its own build, nothing shared but the convention
// (CONVENTION.md in abap2UI5/abap2UI5.github.io).
//
// The index loads a local module. Prism uses classes instead of inline styles
// so all pages can share the same content security policy.
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://abap2ui5.github.io",
  base: "/docs-insights/",
  trailingSlash: "ignore",
  build: {
    format: "directory",
    assets: "assets",
    // one stylesheet file, cached, rather than a <style> per page
    inlineStylesheets: "never",
  },
  devToolbar: { enabled: false },
  markdown: { syntaxHighlight: "prism" },
});
