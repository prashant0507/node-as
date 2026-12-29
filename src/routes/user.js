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
});

userRouter.get("/user/connections", userAuth, async(req, res) => {
    try {
        const loggedInUser = req.user;
        const connectionRequests = await ConnectionRequest.find({
           $or: [
            {toUserId: loggedInUser._id, status: "accepted"},
             {fromUserId: loggedInUser._id, status: "accepted"},
           ]
        }).populate("fromUserId", "firstName lastName").populate("toUserId", "firstName lastName");

        // connectionRequests - will give all information with fromUserId Object but I need only fromUserId Object 
        const data =  connectionRequests.map((row) => {
            // can not comapre directly _id so will have to use toString() or other allowed option
            if(row.fromUserId.toString() === loggedInUser._id.toString()) {
                return row.toUserId;
            }
            return row.fromUserId
        });

        res.json({
            message: "List all connection",
            data: data
        });

    } catch (err) {
        res.status(400).json({
            message: err.message
        })
    }
})

module.exports = userRouter;