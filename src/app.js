const express = require('express');
const connectDB = require("./config/database");
const User = require('./models/user');

const app = express();

// to read req.body otherwise it will give undefined
app.use(express.json());

app.post("/signup", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save(); // return promise
        res.send("user save successfully");
    } catch(err) {
        res.status(400).send("Error saving the user" + err.message)
    }
})

// Find user by email
app.get("/user", async (req, res) => {
    try {
        const userEmail = req.body.emailId;
        const user = await User.find({emailId: userEmail}); // return promise
        // const user = await User.findOne({emailId: userEmail}); // return promise, single doc instead of array so length check will not work
        if (user.length > 0) {
            res.send(user);
        } else {
            res.status(400).send("User not found " + err.message)
        }
        
    } catch(err) {
        res.status(400).send("User not found " + err.message);
    }
})

// Feed API - get all the users
app.get("/feed", async (req, res) => {
    try {
        const users = await User.find({}); // return promise
        res.send(users);
    } catch(err) {
        res.status(400).send("Error saving the user" + err.message)
    }
})

// Delete
app.delete("/user", async(req, res) => {
    try {
        const userId = req.body.userId;
        await User.findByIdAndDelete(userId);
        res.send("Record delete");
    } catch (err) {
        res.status(400).send("Record not Deleted " + err);
    }
})

// Update
app.patch("/user", async(req, res) => {
    try {
        const userId = req.body.userId; //userId not part of schema, so it will ignore, there is no key with this name
        const data = req.body;
        const user = await User.findByIdAndUpdate({_id: userId}, data, {returnDocument: 'before'}); // returnDocument:'after', return doc after update, 
        //await User.findOneAndUpdate({emailId: userId}, data);
        console.log(user);
        res.send("Record update successfully");
    } catch (err) {
        res.status(400).send("Record not Updated: " + err);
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
