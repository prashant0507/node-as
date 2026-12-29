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
        }).populate("fromUserId", ["firstName", "lastName"]); // if we will not pass firstName and lastName will get whole data
        // .populate("fromUserId", "firstName lastName"]); // This is also valid
        res.json({
            message: "Data fetch successfully",
            data: connectionRequests
        });
    } catch (err) {
        res.status(400).send("ERROR " + err.message)
    }
})

module.exports = userRouter;