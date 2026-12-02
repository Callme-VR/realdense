import "dotenv/config";
import express from "express";
import cors from "cors";
import leadsRouter from "./routes/leads.js";
import { isGoogleSheetsConfigured } from "./services/googleSheets.js";

const app = express();

const allowedOrigins = (process.env.FRONTEND_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors(
    allowedOrigins.length > 0
      ? {
          origin: ["http://localhost:3000", ...allowedOrigins],
          credentials: true,
        }
      : undefined
  )
);
app.use(express.json());

app.get("/", (_req, res) => {
  res.json({ message: "Realdense backend is running" });
});

app.get("/health", (_req, res) => {
  const configured = isGoogleSheetsConfigured();
  const status = configured ? 200 : 503;

  res.status(status).json({
    status: configured ? "ok" : "error",
    backend: "running",
    storage: "google_sheets",
    googleSheets: configured ? "configured" : "not_configured",
  });
});

app.use("/api/leads", leadsRouter);

const PORT = Number(process.env.PORT) || 3001;

function start() {
  if (isGoogleSheetsConfigured()) {
    console.log("✅ Google Sheets integration configured");
  } else {
    console.warn("⚠️ Google Sheets env vars are missing");
  }

  app.listen(PORT, () => {
    console.log(`🚀 Backend running on http://localhost:${PORT}`);
  });
}

if (!process.env.VERCEL) {
  start();
}

export default app;
