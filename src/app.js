const express = require("express");
const app = express();

// Error handling
// Prefer mostly try, catch

app.use("/", (err, req, res, next) => {
    if(err) {
        // Log your error
        res.status(500).send("Something went wrong");
    }
})

app.get("/getUserData", (req, res) => {
    throw new Error("No user data")
    res.send("User Data");
})

app.get("/getUserProfile", (req, res) => {
    try {
        // Code
        res.send("User Profile Data sent")
    } catch(err) {
        // Loging error message
        res.status(500).send(err.message);
    }
})


app.listen(3000, () => {
    console.log("Server runnig on port: 3000");
});