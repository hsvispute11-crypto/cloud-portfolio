
const express = require("express");
const { handler } = require("./index");

const app = express();
const PORT = 3000;

app.get("/api/visitors", async (req, res) => {
  try {
    const result = await handler();

    res
      .status(result.statusCode)
      .set(result.headers)
      .send(result.body);
  } catch (error) {
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

