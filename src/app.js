const express = require("express");
const app = express();

// Order of routing matter a lot

// Dynamic routing use : colon
app.get("/user/:userId/:name", (req, res) => {
    console.log("req.params", req.params);
    res.send({firstName: "Akshay", lastName: "Saini"})
})

app.listen(3000, () => {
    console.log("Server runnig on port: 3000");
});