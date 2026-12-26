const express = require('express');
const authRouter = express.Router();
const bcrypt = require('bcrypt');
const User = require('../models/user');
const { validateSignUpData } = require("../utils/validation");

authRouter.post("/signup", async (req, res) => {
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
});

authRouter.post("/login", async (req, res) => {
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

authRouter.post("/logout", async (req, res) => {
    res.cookie("token", null, { 
        maxAge: 7 * 24 * 60 * 60 * 1000 
    });
    res.send("Logout successfully");
});

module.exports = authRouter;