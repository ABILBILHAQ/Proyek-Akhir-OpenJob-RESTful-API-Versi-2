const amqplib = require("amqplib");

const QUEUE_NAME = "application_queue";

let channel = null;

const getChannel = async () => {
  if (channel) return channel;
  const connection = await amqplib.connect({
    hostname: process.env.RABBITMQ_HOST || "localhost",
    port: parseInt(process.env.RABBITMQ_PORT) || 5672,
    username: process.env.RABBITMQ_USER || "guest",
    password: process.env.RABBITMQ_PASSWORD || "guest",
  });
  channel = await connection.createChannel();
  await channel.assertQueue(QUEUE_NAME, { durable: true });
  return channel;
};

const publishToQueue = async (payload) => {
  try {
    const ch = await getChannel();
    ch.sendToQueue(QUEUE_NAME, Buffer.from(JSON.stringify(payload)), {
      persistent: true,
    });
    console.log("Message published:", payload);
  } catch (err) {
    console.error("RabbitMQ publish error:", err.message);
  }
};

module.exports = { publishToQueue, QUEUE_NAME, getChannel };
