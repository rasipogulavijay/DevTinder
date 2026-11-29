const express = require("express");
const app = express();

// Order of routing matter a lot

// This only handle GET call to /user
app.get("/user", (req, res) => {
    res.send({firstName: "Akshay", lastName: "Saini"})
})

app.post("/user", (req, res) => {
    // Saving data to DB
    res.send("Data successfully saved to the database!")
})

app.delete("/user", (req, res) => {
    res.send("Deleted successfully")
})

app.listen(3000, () => {
    console.log("Server runnig on port: 3000");
});