const express = require("express");
const app = express();

// Sequence of routing matter a lot

app.use("/test/2", (req, res) => {
    res.send("Hello 2!");
})

app.use("/test", (req, res) => {
    res.send("Say Hello!");
})

app.use("/", (req, res) => {
    res.send("Without Route!");
})

app.listen(3000, () => {
    console.log("Server runnig on port: 3000");
});