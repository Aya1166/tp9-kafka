const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.json({
    message: "Kafka TP9 API working",
  });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});