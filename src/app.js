const express = require('express');
const connectDB = require("./config/database");
const User = require('./models/user');
const { validateSignUpData } = require("./utils/validation");
const cookieParser = require('cookie-parser');
const { userAuth } = require("./middleware/auth");
const bcrypt = require('bcrypt');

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

        // We need to pass user entered password that's why we are passign password argument here
        const isPasswordValid = await user.validatePassword(password);
        
        if (isPasswordValid) {
            // No need to pass anything which is entered by user, whatever is required that will get it from user 
            const token = await user.getJWT();
            
            res.cookie("token", token, { maxAge: 7 * 24 * 60 * 60 * 1000 }); // maxAge or expire
            res.send("user login successfully");
        } else {
            throw new Error("invalid credential");
        }
    } catch(err) {
        res.status(400).send("Error saving the user => " + err.message)
    }
});

app.get("/profile", userAuth, async(req, res) => {
    try {
        const user = req.user; // in req, user added from auth.js under method userAuth (req.user = user;)
        res.send(user);
    } catch(err) {
        res.status(400).send("invalid request " + err.message)
    }
})

app.post("/sendConnectionRequest", userAuth, async(req, res) => {
    const user = req.user;
    res.send(user.firstName + " send the request");
})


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
