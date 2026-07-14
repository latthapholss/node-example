const express = require("express");

const app = express();
const port = process.env.PORT || 3111;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Hello from Node.js + Express!",
    status: "ok",
  });
});

app.get("/health", (req, res) => {
  res.json({ status: "healthy" });
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:${port}`);
});
