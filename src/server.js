const express = require("express");

const app = express();

const PORT = 3000;

app.get("/health", (req, res) => {
    res.json({
        status: "healthy"
    });
});

app.get("/", (req, res) => {
    res.json({
        message: "Hello from Nazher's DevOps Journey!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});