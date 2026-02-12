const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "perfume_secret_key";

// Fake DB
let perfumes = [
  { id: 1, name: "Dior Sauvage", price: 120, brand: "Dior", description: "Fresh spicy perfume", image_url: "" },
  { id: 2, name: "Bleu de Chanel", price: 150, brand: "Chanel", description: "Woody luxury scent", image_url: "" }
];

// LOGIN
app.post("/admin/login", (req, res) => {
  const { username, password } = req.body;

  if (username === "admin" && password === "1234") {
    const token = jwt.sign({ username }, SECRET, { expiresIn: "1h" });
    return res.json({ token });
  }

  res.status(401).json({ message: "Wrong credentials" });
});

// GET perfumes
app.get("/perfumes", (req, res) => {
  res.json(perfumes);
});

// ADD perfume
app.post("/perfumes", (req, res) => {
  const newPerfume = { id: Date.now(), ...req.body };
  perfumes.push(newPerfume);
  res.json(newPerfume);
});

// EDIT perfume
app.put("/perfumes/:id", (req, res) => {
  const id = Number(req.params.id);
  perfumes = perfumes.map(p => (p.id === id ? { ...p, ...req.body } : p));
  res.json({ message: "Updated" });
});

// DELETE perfume
app.delete("/perfumes/:id", (req, res) => {
  const id = Number(req.params.id);
  perfumes = perfumes.filter(p => p.id !== id);
  res.json({ message: "Deleted" });
});

// START SERVER
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
