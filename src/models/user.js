const mongoose = require('mongoose');
var validator = require('validator');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const userSchema = new mongoose.Schema({
    firstName: {
        type: String,
        required: true,
        minLength: true,
    },
    lastName: {
        type: String
    },
    emailId: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
        validate(value) {
            if(!validator.isEmail(value)) {
                throw new Error("Email is not valid");
            }
        }
    },
    password: {
        type: String,
        required: true,
        validate(value) {
            if(!validator.isStrongPassword(value)) {
                throw new Error("Password is not strong");
            }
        }
    },
    age: {
        type: Number,
        min: 18
    },
    gender: {
        type: String,
        enum: {
            values: ["male", "female"],
            message: `{VALUE} is not a valid gender`
        },
        // validate(value) {
        //     if(!["male", "female", "others"].includes(value)) {
        //         throw new Error("Gender is not valid")
        //     }
        // }
    },
    photoUrl: {
        type: String,
        default: "https://img.magnific.com/premium-vector/cartoon-illustration-manager_272293-4622.jpg",
        validate(value) {
            if(!validator.isURL(value)) {
                throw new Error("URL is not valid");
            }
        }
    },
    about: {
        type: String,
        default: "This is default value"
    },
    skills: {
        type: [String]
    }
},
{timestamps: true}
);

// EXAMPLE OF COMPUND INDEX
// If you have to serach result based on two fields or more that place we can use compund index
// Suppose this code in routes/user.js >  User.find({firstName: 1, lastName: 1})
// userSchema.index({firstName: 1, lastName: 1}) // 1 = ASC, -1 = DSC

userSchema.methods.getJWT = async function() {
    const user = this;
    const token = await jwt.sign({ _id: user._id }, 'test123G', {
        expiresIn: "7d"
    });
    return token;
}

userSchema.methods.validatePassword = async function(passwordInputByUser) {
    const user = this;
    const hashPassword = user.password;
    return await bcrypt.compare(passwordInputByUser, hashPassword);
}

// User > model name
// userSchema > schema
// in mongodb collection name will be created with "users"
// const UserModel = mongoose.model("User", userSchema);

module.exports = mongoose.model("User", userSchema);