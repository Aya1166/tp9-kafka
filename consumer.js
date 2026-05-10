const { Kafka } = require("kafkajs");
const { connectDB, getDB } = require("./db");

const kafka = new Kafka({
  clientId: "consumer",
  brokers: ["localhost:9092"],
});

const consumer = kafka.consumer({ groupId: "group1" });

async function run() {
  await connectDB();
  const db = getDB();

  await consumer.connect();
  await consumer.subscribe({ topic: "test-topic", fromBeginning: true });

  await consumer.run({
    eachMessage: async ({ message }) => {
      const data = JSON.parse(message.value.toString());

      await db.collection("kafka_messages").insertOne({
        ...data,
        createdAt: new Date(),
      });

      console.log("Saved to MongoDB:", data);
    },
  });
}

run();