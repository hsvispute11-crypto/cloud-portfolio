const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

let visits = 0;

// Serve the portfolio website
app.use(express.static(path.join(__dirname, "../website")));

// Visitor counter API
app.get("/api/visitors", (req, res) => {
    visits++;

    res.json({
        message: "Visitor counter backend is working!",
        visits: visits
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});