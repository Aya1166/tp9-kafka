const express = require("express");
const { connectDB, getDB } = require("./db");

const app = express();
app.use(express.json());

connectDB();

app.get("/messages", async (req, res) => {
  const db = getDB();
  const messages = await db.collection("kafka_messages").find().toArray();
  res.json(messages);
});

app.get("/messages/:id", async (req, res) => {
  const db = getDB();
  const message = await db.collection("kafka_messages").findOne({
    _id: new require("mongodb").ObjectId(req.params.id),
  });

  res.json(message);
});

app.listen(3000, () => {
  console.log("API running on http://localhost:3000");
});