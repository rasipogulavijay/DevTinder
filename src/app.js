const express = require("express");
const app = express();
const connectDB = require("./config/database");
const User = require("./models/user");
const { validateSignUpData } = require("./utils/validation");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const { userAuth } = require("./middlewares/auth");


app.use(express.json());
app.use(cookieParser());

app.post("/signup", async (req, res) => {
    try {
        // Validation of data
        validateSignUpData(req);

        // Encrypt password
        const { firstName, lastName, emailId, password } = req.body;

        const passwordHash = await bcrypt.hash(password, 10);
        console.log(passwordHash);

        // Creating a instance of User model
        const user = new User({
            firstName,
            lastName,
            emailId,
            password: passwordHash
        });
        await user.save();
        res.send("User added successfully!");
    } catch (err) {
        res.status(400).send("ERROR : " +  err.message);
    }
})

// login
app.post("/login", async (req, res) => {
    try {
        // validate email id existed in DB
        const { emailId, password } = req.body;
        const user = await User.findOne({ emailId: emailId });
        if (!user) {
            throw new Error("Invalid credentials!")
        }
        // compare req.body.password with database password hash
        const isPasswordValid = await user.validatePassword(password);
        if (isPasswordValid) {
            // Create JWT token 
            const token  = await user.getJWT();
            // Add the token to the cookie and send the response back to the user

            res.cookie("token", token);
            res.send("login successful!!!");
        } else {
           throw new Error("Invalid credentials!"); 
        }
    } catch (err) {
        res.status(400).send("ERROR : " + err.message);
    }
})

// GET - Profile
app.get("/profile", userAuth, async (req, res) => {
    try {
        const user = req.user;
        res.send(user);
    } catch (err) {
        res.status(400).send("ERROR : " + err.message);
    }
})

// POST - Connection Request
app.post("/sendConnectionRequest", userAuth, async(req, res) => {
    console.log("Connection Request");

    res.send("Sending Connection Request!");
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
