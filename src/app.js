const express = require("express");
const app = express();

app.use("/", (req, res, next) => {
    console.log("Handling / route");
    // res.send("Response 1");
    next();
})

app.get("/user",
    (req, res, next) => {
        console.log("Handling /user route");
        next();
    },
    (req, res, next) => {
        console.log("Handling /user route2");
        next();
    },
    (req, res) => {
        console.log("Handling /user route3");
        res.send("Response 3");
    }
)


app.listen(3000, () => {
    console.log("Server runnig on port: 3000");
});