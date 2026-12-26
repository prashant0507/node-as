const express = require('express');
const profileRouter = express.Router();
const { userAuth } = require("../middleware/auth");

profileRouter.get("/profile", userAuth, async(req, res) => {
    try {
        const user = req.user; // in req, user added from auth.js under method userAuth (req.user = user;)
        res.send(user);
    } catch(err) {
        res.status(400).send("invalid request " + err.message)
    }
})

module.exports = profileRouter;