import express from "express";
import fs from "fs/promises";
import cors from "cors";
import path from "path";

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

const DATA_FILE = path.resolve("./data.json");

async function readData() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeData(data) {
  await fs.writeFile(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get("/lists", async (req, res) => {
  const data = await readData();
  res.json(data);
});

app.post("/lists", async (req, res) => {
  const lists = req.body;

  if (!Array.isArray(lists)) {
    return res.status(400).json({ error: "Invalid payload" });
  }

  await writeData(lists);
  res.json({ ok: true });
  
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
