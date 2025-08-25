import express from "express";
import { createServer as createViteServer } from "vite";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function createServer() {
  const app = express();

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: "custom",
  });

  app.use(vite.middlewares);

  app.get("/*", async (req, res) => {
    try {
      let template = fs.readFileSync(
        path.resolve(__dirname, "index.html"),
        "utf-8"
      );

      template = await vite.transformIndexHtml(req.url, template);

      const { render } = await vite.ssrLoadModule("/src/entry-server.jsx");

      const props = { message: "Rendered at " + new Date().toISOString() };
      const appHtml = render(req.url, props); // pass URL

      const html = template
        .replace(`<!--app-html-->`, appHtml)
        .replace(
          `<!--ssr-props-->`,
          `<script>window.__SSR_PROPS__ = ${JSON.stringify(props)}</script>`
        );

      res.status(200).set({ "Content-Type": "text/html" }).end(html);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      console.error("SSR Error:", e);
      res.status(500).end(e.message);
    }
  });

  app.listen(3000, () => {
    console.log("✅ Server running at http://localhost:3000");
  });
}

createServer();