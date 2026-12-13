import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import {
  AGENDA_ITEMS,
  KOPERASI_PRODUCTS,
  KOPERASI_PROFILE,
  VEHICLE_SERVICES,
} from "./src/data/kjwjaData.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function escapeHtmlAttr(value) {
  return String(value || "")
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function resolveBaseOrigin() {
  const raw =
    process.env.VITE_SITE_URL ||
    process.env.SITE_URL ||
    process.env.URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "");
  return raw.replace(/\/+$/, "");
}

function buildShareEntries() {
  const origin = resolveBaseOrigin();
  const entries = [];

  for (const product of KOPERASI_PRODUCTS) {
    const imagePath = product.image || "/hero.webp";
    const sharePath = `/share/produk/${product.id}/`;
    entries.push({
      type: "produk",
      id: product.id,
      routePath: sharePath,
      title: `${product.name} (${product.priceLabel}) — ${KOPERASI_PROFILE.fullName}`,
      description: product.shortDesc,
      imageUrl: origin ? `${origin}${imagePath}` : imagePath,
      pageUrl: origin ? `${origin}${sharePath}` : sharePath,
    });
  }

  for (const service of VEHICLE_SERVICES) {
    const imagePath = service.image || "/hero.webp";
    const sharePath = `/share/jasa/${service.id}/`;
    entries.push({
      type: "jasa",
      id: service.id,
      routePath: sharePath,
      title: `${service.title} — ${KOPERASI_PROFILE.fullName}`,
      description: service.shortDesc,
      imageUrl: origin ? `${origin}${imagePath}` : imagePath,
      pageUrl: origin ? `${origin}${sharePath}` : sharePath,
    });
  }

  for (const publication of AGENDA_ITEMS) {
    const imagePath = publication.photoUrl || "/hero.webp";
    const sharePath = `/share/berita/${publication.id}/`;
    entries.push({
      type: "berita",
      id: publication.id,
      routePath: sharePath,
      title: `${publication.title} — ${KOPERASI_PROFILE.fullName}`,
      description: publication.summary,
      imageUrl: origin ? `${origin}${imagePath}` : imagePath,
      pageUrl: origin ? `${origin}${sharePath}` : sharePath,
    });
  }

  return entries;
}

function injectShareMetaTags(html, entry) {
  const safeTitle = escapeHtmlAttr(entry.title);
  const safeDesc = escapeHtmlAttr(entry.description);
  const safeImage = escapeHtmlAttr(entry.imageUrl);
  const safeUrl = escapeHtmlAttr(entry.pageUrl);
  const safeSiteName = escapeHtmlAttr(KOPERASI_PROFILE.fullName);

  const withoutExistingOg = html
    .replace(/<title>[\s\S]*?<\/title>/i, `<title>${safeTitle}</title>`)
    .replace(/<meta\s+name=["']description["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+property=["']og:[^"']+["'][^>]*>\s*/gi, "")
    .replace(/<meta\s+name=["']twitter:[^"']+["'][^>]*>\s*/gi, "");

  const ogTags = [
    `    <meta name="description" content="${safeDesc}" />`,
    `    <meta property="og:site_name" content="${safeSiteName}" />`,
    `    <meta property="og:type" content="website" />`,
    `    <meta property="og:title" content="${safeTitle}" />`,
    `    <meta property="og:description" content="${safeDesc}" />`,
    `    <meta property="og:image" content="${safeImage}" />`,
    `    <meta property="og:image:alt" content="${safeTitle}" />`,
    `    <meta property="og:url" content="${safeUrl}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${safeTitle}" />`,
    `    <meta name="twitter:description" content="${safeDesc}" />`,
    `    <meta name="twitter:image" content="${safeImage}" />`,
  ].join("\n");

  return withoutExistingOg.replace("</head>", `${ogTags}\n  </head>`);
}

function kjwjaShareMetaPlugin() {
  return {
    name: "kjwja-share-meta-plugin",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const cleanUrl = (req.url || "").split("?")[0].replace(/\/+$/, "");
        const match = cleanUrl.match(/^\/share\/(produk|jasa|berita)\/([^/]+)$/i);
        if (!match) {
          next();
          return;
        }

        const type = match[1].toLowerCase();
        const id = decodeURIComponent(match[2]);
        const entry = buildShareEntries().find(
          (item) => item.type === type && item.id === id
        );
        if (!entry) {
          next();
          return;
        }

        try {
          const templatePath = path.resolve(__dirname, "index.html");
          const rawHtml = fs.readFileSync(templatePath, "utf-8");
          const transformed = await server.transformIndexHtml(
            req.url || "/",
            rawHtml
          );
          const finalHtml = injectShareMetaTags(transformed, entry);
          res.statusCode = 200;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          res.end(finalHtml);
        } catch (error) {
          next(error);
        }
      });
    },
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      const baseIndexPath = path.join(distDir, "index.html");
      if (!fs.existsSync(baseIndexPath)) return;

      const baseHtml = fs.readFileSync(baseIndexPath, "utf-8");
      const entries = buildShareEntries();

      for (const entry of entries) {
        const targetDir = path.join(distDir, "share", entry.type, entry.id);
        fs.mkdirSync(targetDir, { recursive: true });
        const targetHtml = injectShareMetaTags(baseHtml, entry);
        fs.writeFileSync(path.join(targetDir, "index.html"), targetHtml, "utf-8");
      }
    },
  };
}

export default defineConfig({
  publicDir: "assets/public",
  plugins: [react(), tailwindcss(), kjwjaShareMetaPlugin()],
});