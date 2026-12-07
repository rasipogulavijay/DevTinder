const mongoose = require("mongoose");

// Cluster URL- "mongodb+srv://vijayfedeveloper_db_user:z2ezCvAej6syz7YO@cluster0.orlgoua.mongodb.net
// Database - /devTinder
const connectDB = async () => {
    await mongoose.connect(
        "mongodb+srv://vijayfedeveloper_db_user:z2ezCvAej6syz7YO@cluster0.orlgoua.mongodb.net/devTinder"
    )
}

module.exports = connectDB;