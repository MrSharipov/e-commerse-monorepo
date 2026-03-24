import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { uptime } from 'process';

const PORT = 8002;
const app = new Hono();

app.get('/health', (c) => {
  return c.json({
    status: 'Payment Service is healthy!',
    uptime: process.uptime() / 60, // Convert uptime to minutes
    timestamp: Date.now(),
  });
});

const start = async () => {
  try {
    serve(
      {
        fetch: app.fetch,
        port: PORT,
      },
      (info) => {
        console.log(
          `Payment Service is running on http://localhost:${info.port}`,
        );
      },
    );
  } catch (error) {
    console.error('Error starting the server:', error);
    process.exit(1);
  }
};
start();
