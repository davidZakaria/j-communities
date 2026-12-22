import express from "express";
import helmet from "helmet";
import session from "express-session";
import path from "path";
import { config } from "./config.js";
import { prisma } from "./db.js";
import { adminRouter } from "./routes/admin.js";
import { adminNewsRouter } from "./routes/adminNews.js";
import { adminUsersRouter } from "./routes/adminUsers.js";
import { leadsRouter } from "./routes/leads.js";
import { newsRouter } from "./routes/news.js";
import { apiSecurityHeaders, noStoreApi } from "./middleware/security.js";
import {
  buildLlmsTxt,
  buildRobotsTxt,
  buildSitemapXml,
  injectSeoIntoHtml,
  loadHtmlTemplate,
  resolveRouteMeta,
} from "./seo/index.js";
import { resolveProjectRedirect } from "./seo/routes.js";
import {
  isCrossOriginPublicImage,
  isDownloadAsset,
  isDownloadRequest,
  setCrossOriginImagePolicy,
  setDownloadNoindexHeaders,
} from "./staticHeaders.js";

export function createApp() {
  const app = express();

  app.disable("x-powered-by");
  app.set("trust proxy", 1);

  app.use(
    helmet({
      contentSecurityPolicy: false,
      crossOriginEmbedderPolicy: false,
    }),
  );

  app.use(apiSecurityHeaders);

  app.use(express.json({ limit: "256kb" }));

  app.use(
    session({
      name: "jc.sid",
      secret: config.sessionSecret,
      resave: false,
      saveUninitialized: false,
      cookie: {
        httpOnly: true,
        secure: config.isProd,
        sameSite: config.isProd ? "strict" : "lax",
        maxAge: config.sessionMaxAgeMs,
        path: "/",
      },
    }),
  );

  app.use("/api/admin", noStoreApi, adminRouter);
  app.use("/api/admin/users", noStoreApi, adminUsersRouter);
  app.use("/api/admin/news", noStoreApi, adminNewsRouter);
  app.use("/api/leads", noStoreApi, leadsRouter);
  app.use("/api/news", newsRouter);

  app.get("/robots.txt", (_req, res) => {
    res.type("text/plain; charset=utf-8");
    res.send(buildRobotsTxt());
  });

  app.get("/llms.txt", (_req, res) => {
    res.type("text/plain; charset=utf-8");
    res.send(buildLlmsTxt());
  });

  app.get("/sitemap.xml", async (_req, res, next) => {
    try {
      const xml = await buildSitemapXml({ prisma });
      res.type("application/xml; charset=utf-8");
      res.send(xml);
    } catch (err) {
      next(err);
    }
  });

  app.use(
    config.uploadsNewsPublicPath,
    express.static(config.uploadsNewsDir, {
      maxAge: config.isProd ? "7d" : 0,
      setHeaders(res, filePath) {
        res.setHeader("Cache-Control", config.isProd ? "public, max-age=604800" : "no-store");
        if (isCrossOriginPublicImage(filePath)) {
          setCrossOriginImagePolicy(res);
        }
      },
    }),
  );

  app.use((req, res, next) => {
    if (isDownloadRequest(req.path)) {
      setDownloadNoindexHeaders(res);
    }
    next();
  });

  app.use(
    express.static(config.distDir, {
      index: false,
      setHeaders(res, filePath) {
        if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "no-store");
        }
        if (isDownloadAsset(filePath)) {
          setDownloadNoindexHeaders(res);
        }
        if (isCrossOriginPublicImage(filePath)) {
          setCrossOriginImagePolicy(res);
        }
      },
    }),
  );

  app.get("*", async (req, res, next) => {
    if (req.path.startsWith("/api/")) return next();
    if (req.path.includes(".")) return next();
    const redirectTarget = resolveProjectRedirect(req.path);
    if (redirectTarget) {
      return res.redirect(301, redirectTarget);
    }
    try {
      const meta = await resolveRouteMeta(req.path, { prisma });
      const template = loadHtmlTemplate(config.distDir);
      const html = injectSeoIntoHtml(template, meta);
      res.setHeader("Cache-Control", "no-store");
      res.type("html");
      res.status(meta.statusCode ?? 200);
      res.send(html);
    } catch (err) {
      next(err);
    }
  });

  app.use((req, res) => {
    if (req.path.startsWith("/api/")) {
      return res.status(404).json({ error: "Not found" });
    }
    return res.status(404).send("Not found");
  });

  return app;
}
