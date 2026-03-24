import express, {Request, Response} from 'express';
import cors from 'cors';
const PORT = 8000;
const app = express();
app.use(cors({
    origin: 'http://localhost:3000', // Allow requests from this origin
    credentials: true, // Allow cookies to be sent with requests
}))
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'Product Service is healthy!',
    uptime: process.uptime() / 60, // Convert uptime to minutes
    timestamp: Date.now(),
  });
});

app.listen(PORT, () => {
  console.log(`Product service is running on http://localhost:${PORT}`);
});