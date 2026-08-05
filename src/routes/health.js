const express = require("express");
const healthRouter = require("./routes/health");

const app = express();

const PORT = 3000;

app.use("/health", healthRouter);

app.get("/", (req, res) => {
    res.json({
        message: "Hello from Nazher's DevOps Journey!"
    });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});