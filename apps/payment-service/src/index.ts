import { clerkMiddleware, getAuth } from '@hono/clerk-auth';
import { serve } from '@hono/node-server';
import { Hono } from 'hono';
import { shouldBeUser } from './midleware/authMiddleware.js';

const PORT = 8002;
const app = new Hono();

app.use('*', clerkMiddleware());

app.get('/health', (c) => {
  return c.json({
    status: 'Payment Service is healthy!',
    uptime: process.uptime() / 60, // Convert uptime to minutes
    timestamp: Date.now(),
  });
});

app.get('/test', shouldBeUser, (c) => {
  return c.json({
    message: 'You are logged in for Payment Service!',
    userId: c.get('userId'), // Access the user ID set by the middleware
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
