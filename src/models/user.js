const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String
    },
    lastName: {
        type: String
    },
    emailId: {
        type: String
    },
    password: {
        type: String
    },
    age: {
        type: Number
    },
    gender: {
        type: String
    }
});

// User > model name
// userSchema > schema
// in mongodb collection name will be created with "users"
// const UserModel = mongoose.model("User", userSchema);

module.exports = mongoose.model("User", userSchema);