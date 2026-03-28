import express, {Request, Response} from 'express';
import cors from 'cors';
import { clerkMiddleware, getAuth } from '@clerk/express';
import { shouldBeUser } from './midleware/authMiddleware.js';
const PORT = 8000;
const app = express();

app.use(cors({
    origin: 'http://localhost:3000', // Allow requests from this origin
    credentials: true, // Allow cookies to be sent with requests
}))

app.use(clerkMiddleware());

app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'Product Service is healthy!',
    uptime: process.uptime() / 60, // Convert uptime to minutes
    timestamp: Date.now(),
  });
});

app.get('/test', shouldBeUser, (req: Request, res: Response) => {
  res.json({
    message: 'You are authenticated and can access Product Service!',
    userId: req.userId,
  });
});

app.listen(PORT, () => {
  console.log(`Product service is running on http://localhost:${PORT}`);
});