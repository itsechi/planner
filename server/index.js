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
  const newList = req.body;

  const data = await readData();
  data.push(newList);

  await writeData(data);
  res.json(newList);
});

app.post("/lists/:listId/tasks", async (req, res) => {
  const { listId } = req.params;
  const task = req.body;

  const data = await readData();

  const list = data.find((l) => l.id === listId);
  if (!list) return res.sendStatus(404);

  list.tasks.push(task);

  await writeData(data);
  res.json(task);
});

app.patch("/lists/:listId/tasks/:taskId", async (req, res) => {
  const { listId, taskId } = req.params;
  const data = await readData();
  const list = data.find((l) => l.id === listId);
  if (!list) return res.sendStatus(404);

  const task = list.tasks.find((t) => t.id === taskId);
  if (!task) return res.sendStatus(404);

  task.completed = !task.completed;

  await writeData(data);
  res.json(task);
});

app.delete("/lists/:listId/tasks/:taskId", async (req, res) => {
  const { listId, taskId } = req.params;
  const data = await readData();
  const list = data.find((l) => l.id === listId);
  if (!list) return res.sendStatus(404);

  list.tasks = list.tasks.filter((t) => t.id !== taskId);
  await writeData(data);
  res.sendStatus(204);
});

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});
