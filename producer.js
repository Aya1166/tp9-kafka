const { Kafka } = require("kafkajs");
require("dotenv").config();

const kafka = new Kafka({
  clientId: "tp9-producer",
  brokers: [process.env.KAFKA_BROKER],
});

const producer = kafka.producer();

async function run() {
  await producer.connect();

  setInterval(async () => {
    const data = {
      sensor: "sensor-01",
      temperature: (20 + Math.random() * 10).toFixed(2),
      createdAt: new Date().toISOString(),
    };

    await producer.send({
      topic: process.env.KAFKA_TOPIC,
      messages: [
        {
          key: data.sensor,
          value: JSON.stringify(data),
        },
      ],
    });

    console.log("Message sent:", data);
  }, 2000);
}

run().catch(console.error);