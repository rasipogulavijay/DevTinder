const express = require("express");
const app = express();

app.use("/test", (req, res) => {
    res.send("Say Hello!");
})

app.listen(3000, () => {
    console.log("Server runnig on port: 3000");
});