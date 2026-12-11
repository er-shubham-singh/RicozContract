import 'dotenv/config';
import app from './app.js';
import { connectDatabase } from './config/db.js';
import { startRenewalJob } from './jobs/renewalJob.js';

const port = Number(process.env.PORT || 5000);
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  console.error('JWT_SECRET must be set to a random value of at least 32 characters.');
  process.exit(1);
}

try {
  await connectDatabase();
  const server = app.listen(port, () => console.log(`RicozContract API listening on http://localhost:${port}`));
  if (process.env.ENABLE_CRON !== 'false') startRenewalJob();
  const shutdown = (signal) => {
    console.log(`${signal} received. Closing HTTP server...`);
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(1), 10000).unref();
  };
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
} catch (error) {
  console.error('Backend startup failed:', error.message);
  process.exit(1);
}
