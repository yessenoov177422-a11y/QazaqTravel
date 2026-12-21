require("dotenv").config();
const express = require("express");
const { Pool } = require("pg");

const app = express();
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

app.use(express.json());
app.use(express.static("public"));

// Returns the name of the first missing or wrong field
function findBad(body, limits) {
  return Object.keys(limits).find((key) => {
    const value = body?.[key];
    return typeof value !== "string" || !value.trim() || value.length > limits[key];
  });
}

function fail(res, error) {
  console.error(error);
  res.status(500).json({ error: "Server error" });
}

app.get("/api/destinations", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM destinations ORDER BY id");
    res.json(result.rows);
  } catch (error) { fail(res, error); }
});

app.post("/api/destinations", async (req, res) => {
  const bad = findBad(req.body, { name: 100, category: 30, description: 1000 });
  if (bad) return res.status(400).json({ error: `Field "${bad}" is missing or too long` });
  const { name, category, description, image } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO destinations (name, category, description, image) VALUES ($1, $2, $3, $4) RETURNING *",
      [name.trim(), category.trim(), description.trim(), image || "images/placeholder.svg"]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) { fail(res, error); }
});

app.delete("/api/destinations/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1 || id > 2147483647) {
    return res.status(404).json({ error: "Not found" });
  }
  try {
    const result = await pool.query("DELETE FROM destinations WHERE id = $1", [id]);
    if (result.rowCount === 0) return res.status(404).json({ error: "Not found" });
    res.status(204).end();
  } catch (error) { fail(res, error); }
});

app.post("/api/messages", async (req, res) => {
  const bad = findBad(req.body, { name: 100, email: 150, topic: 60, message: 2000 });
  if (bad) return res.status(400).json({ error: `Field "${bad}" is missing or too long` });
  const { name, email, topic, message } = req.body;
  if (!/^\S+@\S+\.\S+$/.test(email)) return res.status(400).json({ error: "Email is not valid" });
  try {
    const result = await pool.query(
      "INSERT INTO messages (name, email, topic, message) VALUES ($1, $2, $3, $4) RETURNING *",
      [name, email, topic, message]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) { fail(res, error); }
});

app.get("/api/messages", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM messages ORDER BY created_at DESC");
    res.json(result.rows);
  } catch (error) { fail(res, error); }
});

// Bad JSON and other errors also answer with JSON
app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ error: "Request failed" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`http://localhost:${port}`));
app.get("/", (req, res) => res.redirect("/index.html"));
