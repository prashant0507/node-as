const express = require('express');
const userRouter = express.Router();
const { userAuth } = require("../middleware/auth");
const ConnectionRequest = require('../models/connectionRequest');

userRouter.get("/user/requests/received", userAuth, async(req, res) => {
    try {
        const loggedInUser = req.user;
        const connectionRequests = await ConnectionRequest.find({
            toUserId: loggedInUser._id,
            status: "interested"
        })
        res.json({
            message: "Data fetch successfully",
            data: connectionRequests
        });
    } catch (err) {
        res.status(400).send("ERROR " + err.message)
    }
})

module.exports = userRouter;