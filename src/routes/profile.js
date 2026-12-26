const express = require('express');
const profileRouter = express.Router();
const { userAuth } = require("../middleware/auth");
const {validateEditProfileData} = require("../utils/validation");

profileRouter.get("/profile/view", userAuth, async(req, res) => {
    try {
        const user = req.user; // in req, user added from auth.js under method userAuth (req.user = user;)
        res.send(user);
    } catch(err) {
        res.status(400).send("invalid request " + err.message)
    }
});

profileRouter.patch("/profile/edit", userAuth, async(req, res) => {
    try {
        if(!validateEditProfileData(req)) {
            throw new Error("Invalid Edit Request");
        }

        const loggedInUser = req.user; // in req, user added from auth.js under method userAuth (req.user = user;)
        Object.keys(req.body).forEach((key) => (loggedInUser[key] = req.body[key]));
        await loggedInUser.save();
        res.json({
            message: `${loggedInUser.firstName}, Your profile has been updated`,
            data: loggedInUser
        });
    } catch(err) {
        res.status(400).send("invalid request " + err.message)
    }
});

module.exports = profileRouter;