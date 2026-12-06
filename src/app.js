const express = require("express");
const app = express();

// app.use("/route", [rH1, rH2, rH3, rH4, rH5]);
// Order of routing matter a lot

app.use("/user", [
    (req, res, next) => {
        console.log("1st reposnse");
        next();
    },
    (req, res, next) => {
        console.log("2nd response");
        next();
    }
],
    (req, res, next) => {
        console.log("3rd response");
        next();
    },
    (req, res, next) => {
        console.log("4th response");
        res.send("4th DATA sent!");
    })

app.listen(3000, () => {
    console.log("Server runnig on port: 3000");
});