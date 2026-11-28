import express from 'express';
import fs from 'fs';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import {
  createIronGymReview,
  createIronGymTrial,
  getIronGymOverview,
  listIronGymTrials,
} from './server/store';

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const isProduction = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '100kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      gym: 'Iron Gym',
      city: 'Abbottabad, KPK',
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/overview', (_req, res) => {
    try {
      const overview = getIronGymOverview();
      res.json(overview);
    } catch {
      res.status(500).json({ error: 'Unable to load Iron Gym Abbottabad review data.' });
    }
  });

  app.post('/api/reviews', async (req, res) => {
    try {
      const result = await createIronGymReview(req.body ?? {});
      if (result.errors) {
        res.status(400).json({ error: 'Please check your review fields.', errors: result.errors });
        return;
      }
      const overview = getIronGymOverview();
      res.status(201).json({ review: result.review, ...overview });
    } catch {
      res.status(500).json({ error: 'Failed to publish your review.' });
    }
  });

  app.get('/api/trials', (req, res) => {
    try {
      const ref = typeof req.query.ref === 'string' ? req.query.ref : undefined;
      const trials = listIronGymTrials(ref);
      res.json({ trials });
    } catch {
      res.status(500).json({ error: 'Unable to load trial pass records.' });
    }
  });

  app.post('/api/trials', async (req, res) => {
    try {
      const result = await createIronGymTrial(req.body ?? {});
      if (result.errors) {
        res.status(400).json({ error: 'Please correct the highlighted fields.', errors: result.errors });
        return;
      }
      res.status(201).json({ booking: result.booking });
    } catch {
      res.status(500).json({ error: 'Failed to confirm trial visit pass.' });
    }
  });

  if (!isProduction) {
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        // Allow the Arena preview proxy host (and localhost) during development.
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Iron Gym Abbottabad server listening on http://localhost:${PORT}`);
  });
}

startServer();
