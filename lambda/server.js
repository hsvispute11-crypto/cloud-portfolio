
const express = require("express");

const app = express();
const PORT = 3000;

let visits = 0;

app.get("/visitor-count", (req, res) => {
  visits++;

  res.json({
    message: "Visitor counter API is working!",
    visits: visits
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
