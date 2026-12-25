const express = require('express');
const connectDB = require("./config/database");
const User = require('./models/user');
const { validateSignUpData } = require("./utils/validation");
const bcrypt = require('bcrypt');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');

const app = express();

// to read req.body otherwise it will give undefined
app.use(express.json());
app.use(cookieParser());


app.post("/signup", async (req, res) => {
    try {
        // validation of data
        // Encrypt the pass
        validateSignUpData(req);

        const {firstName, lastName, emailId, password} = req.body;

        //encrypt the password
        const passwordHash = await bcrypt.hash(password, 10);

        const user = new User({
            firstName,
            lastName,
            emailId,
            password: passwordHash
        });
        console.log(user);
        await user.save(); // return promise
        res.send("user save successfully");
    } catch(err) {
        res.status(400).send("Error saving the user" + err.message)
    }
})

// login
app.post("/login", async (req, res) => {
    try {
        const {emailId, password} = req.body;

        const user = await User.findOne({
            emailId: emailId
        })

        if(!user) {
            throw new Error("User doesn't exist")
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (isPasswordValid) {
            const token = await jwt.sign({ _id: user._id }, 'test123G');
            res.cookie("token", token);
            res.send("user login successfully");
        } else {
            throw new Error("invalid credential");
        }

        
    } catch(err) {
        res.status(400).send("Error saving the user" + err.message)
    }
});

app.get("/profile", async(req, res) => {
    try {
        const cookies = req.cookies;
        const { token } = cookies;
        if(!token) {
            throw new console.error("invalid token");
        }
        const decode_msg = await jwt.verify(token, 'test123G');
        const {_id} = decode_msg;
        console.log("loggedin user" + _id);
        const user = await User.findById(_id);
        if(!user) {
            throw new error("user doesn't exist");
        }
        res.send(user);
    } catch(err) {
        res.status(400).send("invalid request " + err.message)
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
});

// Feed API - get all the users
app.get("/feed", async (req, res) => {
    try {
        const users = await User.find({}); // return promise
        res.send(users);
    } catch(err) {
        res.status(400).send("Error saving the user" + err.message)
    }
});

// Delete
app.delete("/user", async(req, res) => {
    try {
        const userId = req.body.userId;
        await User.findByIdAndDelete(userId);
        res.send("Record delete");
    } catch (err) {
        res.status(400).send("Record not Deleted " + err);
    }
});

// Update
app.patch("/user/:userId", async(req, res) => {
    try {
        const userId = req.params.userId;
        console.log(userId);
        const data = req.body;

        const ALLOWED_UPDATES = ["photoUrl", "about", "skills", "age", "gender"];
        const isUpdatedAllowed = Object.keys(data).every((key) => {
            return ALLOWED_UPDATES.includes(key)
        })

        console.log(isUpdatedAllowed);

        if(!isUpdatedAllowed) {
            throw new Error("Update not allowed");
        }

        if(data?.skills.length > 10) {
            throw new Error("skill can not be more than 10");
        }

        console.log(data?.skills.length);
        
        const user = await User.findByIdAndUpdate({_id: userId}, data, {
            returnDocument: 'before',
            runValidators: true // allow run validator for existing record
        }); // returnDocument:'after', return doc after update, 
        
        //await User.findOneAndUpdate({emailId: userId}, data);

        res.send("Record update successfully");
    } catch (err) {
        res.status(400).send("11Record not Updated: " + err);
    }
});


connectDB()
.then(async() => {
    console.log('Database connected');
    
    // one-time: make sure the unique index on emailId exists
    await User.syncIndexes();
    console.log('Indexes synced');

    app.listen(3000, () => {
        console.log('server is up');
    });
})
.catch((err) => {
    console.log("Database can not be connected")
});
