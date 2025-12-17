import path from "path";
import express, { Express } from "express";

export function serveStatic(app: Express) {
  const clientPath = path.resolve(process.cwd(), "client", "dist");

  app.use(express.static(clientPath));

  app.get("*", (_req, res) => {
    res.sendFile(path.join(clientPath, "index.html"));
  });
}
