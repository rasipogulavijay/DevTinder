const express = require("express");
const app = express();
const connectDB = require("./config/database");
const User = require("./models/user");

app.post("/signup", async(req, res) => {
    // Creating a instance of User model
    const user = new User({
        firstName: "vijay",
        lastName: "Kumar",
        emailId: "rvk@gmail.com",
        password: "rvk@123"
    })

    // Error handling wrap all the code by try, catch block
    try {
        await user.save();
        res.send("User added successfully!");
    } catch (err) {
        res.status(400).send("Error saving the user: " + err.message);
    }
})

connectDB()
    .then(() => {
        console.log("database connection establised....");
        // listen requests from client
        app.listen(3000, () => {
            console.log("Server runnig on port: 3000");
        });
    })
    .catch((err) => {
        console.error("database connot be connected..")
    })
