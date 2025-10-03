// server/routes.js
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";
import pool from "./db.js";

const router = express.Router();

// __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/* -------------------- Static pages -------------------- */
router.get("/", (_req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "index.html"));
});
router.get("/page2.html", (_req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "page2.html"));
});
router.get("/page3.html", (_req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "page3.html"));
});
router.get("/page4.html", (_req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "page4.html"));
});
router.get("/page5.html", (_req, res) => {
  res.sendFile(path.join(process.cwd(), "public", "page5.html"));
});

/* -------------------- API: Login (index.html) -------------------- */
router.post("/api/login", (req, res) => {
  const { name, surname, email, accepted } = req.body || {};
  if (!name || !surname || !email || !accepted) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  return res.json({ userId: uuidv4() });
});

/* -------------------- API: Industries --------------------
   Table:  `Industry`
   Column: `Industry` (case-sensitive)
----------------------------------------------------------- */
router.get("/api/industries", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT `Industry` FROM `Industry` ORDER BY `Industry`"
    );
    res.json(rows); // [{ Industry: "Agriculture" }, ...]
  } catch (err) {
    console.error("DB error /api/industries:", err);
    res.status(500).json({ error: "Failed to load industries" });
  }
});

/* -------------------- API: Save client info (page2.html) -------------------- */
router.post("/api/client-info", (req, res) => {
  const { userId, companyName, industry, activities, intent } = req.body || {};
  if (!userId || !industry || !activities || !intent) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  // TODO: save to DB if needed
  console.log("Client info received:", { userId, companyName, industry, activities, intent });
  res.json({ success: true, message: "Client info saved" });
});

/* -------------------- API: Fuels --------------------
   Table: `Fuels` (capital F)
   Used by page3.html via fetch('/api/Fuels')
----------------------------------------------------- */
router.get("/api/Fuels", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM `Fuels` ORDER BY `Fuel`");
    res.json(rows);
  } catch (err) {
    console.error("DB error /api/Fuels:", err);
    res.status(500).json({ error: "Failed to load fuels" });
  }
});

/* Optional alias */
router.get("/api/fuels", async (_req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM `Fuels` ORDER BY `Fuel`");
    res.json(rows);
  } catch (err) {
    console.error("DB error /api/fuels:", err);
    res.status(500).json({ error: "Failed to load fuels" });
  }
});

/* -------------------- API: Renewables --------------------
   Table: `Renewables`
   Columns: `Renewable`, `kWh`, `MWh`, `GWh`  (conversion factors)
   Used by page4.html via fetch('/api/Renewables')
----------------------------------------------------------- */
router.get("/api/Renewables", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT `Renewable`,`kWh`,`MWh`,`GWh` FROM `Renewables` ORDER BY `Renewable`"
    );
    res.json(rows);
  } catch (err) {
    console.error("DB error /api/Renewables:", err);
    res.status(500).json({ error: "Failed to load renewables" });
  }
});

/* Optional alias */
router.get("/api/renewables", async (_req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT `Renewable`,`kWh`,`MWh`,`GWh` FROM `Renewables` ORDER BY `Renewable`"
    );
    res.json(rows);
  } catch (err) {
    console.error("DB error /api/renewables:", err);
    res.status(500).json({ error: "Failed to load renewables" });
  }
});

export default router;
