import Fastify from 'fastify';
import { clerkPlugin, getAuth } from '@clerk/fastify';
import { shouldBeUser } from './midleware/authMiddleware.js';

const PORT = 8001;
const fastify = Fastify();

fastify.register(clerkPlugin);

fastify.get('/health', async (request, reply) => {
  return reply.status(200).send({
    status: 'Order Service is healthy!',
    uptime: process.uptime() / 60, // Convert uptime to minutes
    timestamp: Date.now(),
  });
});

fastify.get('/test', { preHandler: shouldBeUser }, async (request, reply) => {
  return reply.status(200).send({
    message: 'You are authenticated and can access Order Service!',
    userId: request.userId,
  });
});

const start = async () => {
  try {
    await fastify.listen({ port: PORT  });
    console.log(`Order Service is running on http://localhost:${PORT}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
}
start();