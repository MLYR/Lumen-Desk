import { fileURLToPath } from "node:url";
import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";

// 纯静态输出。/console 构建成 dist/console/index.html，随后由 scripts/split-private.mjs 移到 dist-private/。
export default defineConfig({
  output: "static",
  trailingSlash: "ignore",
  build: { format: "directory" },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
    server: {
      proxy: {
        "/api": "http://localhost:3000",
        "/lab-files": "http://localhost:3000",
      },
    },
    preview: {
      proxy: {
        "/api": "http://localhost:3000",
        "/lab-files": "http://localhost:3000",
      },
    },
  },
});
