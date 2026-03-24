import Fastify from 'fastify';

const PORT = 8001;
const fastify = Fastify();

fastify.get('/health', async (request, reply) => {
  return reply.status(200).send({
    status: 'Order Service is healthy!',
    uptime: process.uptime() / 60, // Convert uptime to minutes
    timestamp: Date.now(),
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