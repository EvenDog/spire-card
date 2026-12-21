// Tells Vite how to combine our code and Lit into one file for Home Assistant.
// "npm run dev" uses index.html instead, so the preview page is never included.
import { defineConfig } from "vite";

export default defineConfig({
  build: {
    lib: {
      entry: "src/index.ts",
      // "es" means a JavaScript module, the resource type we choose in HA.
      formats: ["es"],
      fileName: () => "spire-card.js",
    },
  },
});
