const express = require("express");
const app = express();
const connectDB = require("./config/database");
const User = require("./models/user");

app.use(express.json());

app.post("/signup", async(req, res) => {
    // Creating a instance of User model
    const user = new User(req.body);
    // Error handling wrap all the code by try, catch block
    try {
        await user.save();
        res.send("User added successfully!");
    } catch (err) {
        res.status(400).send("Error saving the user: " + err.message);
    }
})

// GET user by emailID
app.get("/user", async (req, res) => {
    const userEmail = req.body.emailId;

    try {
        const users = await User.find({emailId: userEmail});
        if(users.length === 0) {
            res.status(404).send("User not found");
        } else {
            res.send(users);
        }
    } catch(err) {
        res.status(400).send("Something went wrong");
    }

})

// GET /feed API to get all the users
app.get("/feed", async(req, res) => {
    try {
        const users = await User.find({});
        res.send(users);
    } catch(err) {
        res.status(400).send("Something went wrong");
    }
})

// Delete user by ID
app.delete("/user", async(req, res) => {
    const userId = req.body.userId;
    try {
        const user = await User.findByIdAndDelete({_id: userId});
        res.send("User deleted successfully")
    } catch(err) {
        res.status(400).send("Something went wrong");
    }
})

// Update - user by ID
app.patch("/user/:userId", async(req, res) => {
    const userId = req.params?.userId;
    const data = req.body;
    try {
        const ALLOWED_UPDATES = [
            "userId", "photoUrl", "about", "gender", "age", "skills"
        ]
        const isUpdateAllowed = Object.keys(data).every((k) => {
            return ALLOWED_UPDATES.includes(k);
        })
        if(!isUpdateAllowed) {
            throw new Error("Update not allowed")
        }
        if(data.skills.length > 10) {
           throw new Error("Skills can not be more than 10") 
        }
        const user = await User.findByIdAndUpdate({_id: userId}, data, {
            returnDocument: "after",
            runValidators: true,
        });
        console.log(user);
        res.send("User updated successfully!");
    } catch(err) {
        res.status(400).send("FAILED ERROR: " + err.message)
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
