const express = require('express');
const connectDB = require("./config/database");
const User = require('./models/user');

const app = express();

app.post("/signup", async (req, res) => {
    const userObj = {
        "firstName": "pankaj",
        "lastName": "shrivastva",
        "emailId": "test@gmail.com",
        "password": "test123G",
        "age": "36",
        "gender": "male"
    }
    try {
        const user = new User(userObj);
        await user.save(); // return promise
        res.send("user save successfully");
    } catch(err) {
        res.status(400).send("Error saving the user" + err.message)
    }
})

connectDB()
.then(() => {
    console.log('Database connected');
    app.listen(3000, () => {
        console.log('server is up');
    });
})
.catch((err) => {
    console.log("Database can not be connected")
});
