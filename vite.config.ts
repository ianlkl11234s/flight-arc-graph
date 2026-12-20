import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";

export default defineConfig({
  build: {
    rollupOptions: {
      input: { index: "index.html", analytics: "src/privacy/staticAnalytics.ts" },
      output: {
        entryFileNames: (entry) => entry.name === "analytics" ? "analytics.js" : "assets/[name]-[hash].js",
      },
    },
  },
  plugins: [
    react(),
    {
      name: "serve-large-json",
      configureServer(server) {
        // Serve large JSON files from public/ before SPA fallback kicks in
        server.middlewares.use((req, res, next) => {
          if (req.url?.endsWith(".json")) {
            const filePath = path.join(__dirname, "public", req.url);
            if (fs.existsSync(filePath)) {
              res.setHeader("Content-Type", "application/json");
              fs.createReadStream(filePath).pipe(res);
              return;
            }
          }
          next();
        });
      },
    },
  ],
  assetsInclude: ["**/*.vert", "**/*.frag"],
});
