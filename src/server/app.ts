import express from 'express';
import type { Express } from 'express';

const app: Express = express();

app.use(express.json());

// Example route Hello world
app.get('/', (_req, res) => {
  return res.send('Hello, World!');
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'OK' });
});

export default app;
