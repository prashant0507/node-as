const jwt = require('jsonwebtoken');
const User = require('../models/user');

const userAuth = async(req, res, next) => {
    try {
        // Read the token from the req cookies
        const {token} = req.cookies; 
        if(!token) {
            throw new console.error("invalid token");
        }

        // validate the token
        const decode_msg = await jwt.verify(token, 'test123G');

        // find the user
        const {_id} = decode_msg;
        console.log("loggedin user" + _id);
        const user = await User.findById(_id);
        if(!user) {
            throw new error("user doesn't exist");
        }
        req.user = user;
        next();
    } catch(err) {
        res.status(400).send("user not authenticate =>  " + err.message);
    }
    
};

module.exports = {
    userAuth
}