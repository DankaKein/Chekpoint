const fastify = require('fastify')({ logger: true });
const fs = require('fs');
const path = require('path');


fastify.get('/', (request, reply) => {
  const filePath = path.join(__dirname, 'public', 'index.html');
  const htmlContent = fs.readFileSync(filePath, 'utf8');
  reply.type('text/html').send(htmlContent);
});

fastify.get('/api', (request, reply) => {
  reply.send({ message: "Запрос прошел успешно" });
});

const start = async () => {
    await fastify.listen({ port: 3000, host: '127.0.0.1' });
};

start();