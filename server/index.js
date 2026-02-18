import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors'; // <-- add this

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Enable CORS for all routes
app.use(cors()); // <-- add this

app.use(express.json());

const STROKES_FILE = path.join(__dirname, 'strokes.json');

// Ensure file exists
async function initFile() {
  try {
    await fs.access(STROKES_FILE);
  } catch {
    await fs.writeFile(STROKES_FILE, '[]');
  }
}
initFile();

// GET all strokes
app.get('/api/strokes', async (req, res) => {
  try {
    const data = await fs.readFile(STROKES_FILE, 'utf8');
    res.json(JSON.parse(data));
  } catch (err) {
    res.status(500).json({ error: 'Failed to read strokes' });
  }
});

// POST a new stroke
app.post('/api/strokes', async (req, res) => {
  try {
    const newStroke = req.body;
    const data = await fs.readFile(STROKES_FILE, 'utf8');
    const strokes = JSON.parse(data);
    strokes.push(newStroke);
    await fs.writeFile(STROKES_FILE, JSON.stringify(strokes, null, 2));
    res.status(201).json({ message: 'Stroke saved' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save stroke' });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));