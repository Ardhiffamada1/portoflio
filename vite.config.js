import fs from "node:fs";
import path from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function portfolioJsonSaver() {
  return {
    name: "portfolio-json-saver",
    configureServer(server) {
      server.middlewares.use("/__save-portfolio-data", (req, res, next) => {
        if (req.method !== "POST") {
          next();
          return;
        }
        let body = "";
        req.on("data", (chunk) => {
          body += chunk;
        });
        req.on("end", () => {
          try {
            const parsed = JSON.parse(body);
            if (!parsed || !parsed.EN || !parsed.ID) {
              res.statusCode = 400;
              res.setHeader("Content-Type", "application/json");
              res.end(
                JSON.stringify({
                  ok: false,
                  error: "Format JSON harus memiliki key EN dan ID.",
                })
              );
              return;
            }
            const filePath = path.resolve(
              process.cwd(),
              "public/portfolio-data.json"
            );
            fs.writeFileSync(
              filePath,
              JSON.stringify(parsed, null, 2) + "\n",
              "utf-8"
            );
            res.statusCode = 200;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: true }));
          } catch (err) {
            res.statusCode = 400;
            res.setHeader("Content-Type", "application/json");
            res.end(JSON.stringify({ ok: false, error: err.message }));
          }
        });
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), portfolioJsonSaver()],
});
