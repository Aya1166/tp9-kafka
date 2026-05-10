const { Kafka } = require("kafkajs");

const kafka = new Kafka({
  clientId: "producer",
  brokers: ["localhost:9092"],
});

const producer = kafka.producer();

const run = async () => {
  await producer.connect();

  setInterval(async () => {
    const message = {
      deviceId: "sensor-1",
      temperature: Math.random() * 30,
      time: new Date().toISOString(),
    };

    await producer.send({
      topic: "test-topic",
      messages: [
        { value: JSON.stringify(message) }
      ],
    });

    console.log("Sent:", message);
  }, 2000);
};

run();