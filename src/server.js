import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import pino from 'pino-http';

dotenv.config();

const app = express();

app.use(cors());

app.use(pino());

app.use(express.json());

const port = process.env.PORT ?? 3000;

app.get('/notes', (req, res) => {
  res.json({ message: 'Retrieved all notes' });
});

app.get('/notes/:noteId', (req, res) => {
  res.json({
    message: `Retrieved note with ID: ${req.params.noteId}`,
  });
});

app.get('/test-error', () => {
  throw new Error('Simulated server error');
});

app.use((err, req, res, next) => {
  res.status(500).json({
    message: err.message,
  });
});

app.use((req, res) => {
  res.status(404).json({
    message: 'Route not found',
  });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
