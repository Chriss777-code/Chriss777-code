import express from "express";

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get("/", (_req, res) => {
    res.json({
      name: "chriss777-code",
      message: "Hello from the Chriss777-code service!",
    });
  });

  app.get("/health", (_req, res) => {
    res.json({ status: "ok", uptime: process.uptime() });
  });

  app.post("/echo", (req, res) => {
    res.json({ youSent: req.body ?? null });
  });

  return app;
}
