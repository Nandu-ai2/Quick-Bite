import express, { type Request, Response, NextFunction } from "express";
import { createServer } from "http";
import cors from "cors";

import { registerRoutes } from "./routes";
import { serveStatic } from "./static";

const app = express();
const httpServer = createServer(app);

/* ============================
   GLOBAL MIDDLEWARE
============================ */

// Allow CORS for Admin Panel + Mobile APK
app.use(
  cors({
    origin: "*", // for demo; restrict in production
    credentials: true,
  })
);

// Extend IncomingMessage to store rawBody
declare module "http" {
  interface IncomingMessage {
    rawBody?: unknown;
  }
}

// Body parsers
app.use(
  express.json({
    verify: (req, _res, buf) => {
      (req as any).rawBody = buf;
    },
  })
);
app.use(express.urlencoded({ extended: false }));

/* ============================
   LOGGER
============================ */
export function log(message: string, source = "express") {
  const time = new Date().toLocaleTimeString();
  console.log(`${time} [${source}] ${message}`);
}

// API request logger
app.use((req, res, next) => {
  const start = Date.now();
  const originalJson = res.json;

  res.json = function (body, ...args) {
    const duration = Date.now() - start;
    if (req.path.startsWith("/api")) {
      log(`${req.method} ${req.path} ${res.statusCode} (${duration}ms)`);
    }
    return originalJson.apply(res, [body, ...args]);
  };

  next();
});

/* ============================
   BOOTSTRAP SERVER
============================ */
(async () => {
  try {
    // Register all API routes (auth, food, users, etc.)
    await registerRoutes(httpServer, app);

    // Global error handler
    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      log(err.message || "Unhandled error", "error");
      res.status(err.status || 500).json({
        message: err.message || "Internal Server Error",
      });
    });

    // Frontend handling
    if (process.env.NODE_ENV === "production") {
      // Serve built admin panel / client
      serveStatic(app);
    } else {
      // Dev mode (Vite)
      const { setupVite } = await import("./vite");
      await setupVite(httpServer, app);
    }

    // Start server
    const port = Number(process.env.PORT) || 5000;
    httpServer.listen(port, "0.0.0.0", () => {
      log(`🚀 QuickBite backend running on port ${port}`);
    });
  } catch (error: any) {
    log(error.message || "Failed to start server", "fatal");
    process.exit(1);
  }
})();
