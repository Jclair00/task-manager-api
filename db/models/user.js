//defines user model
let mongoose = require('mongoose');

let bcrypt = require('bcryptjs');
let validator = require('validator');
let jwt = require('jsonwebtoken');

require('dotenv').config();

//create schema for user model
let userSchema = mongoose.Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    age: {
        type: Number,
        default: 0,
        validate(value) {
            if (value < 0) {
                throw new Error('Age must be a positive number');
            }
        }
    },

    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
        unique: true,
        validate(value) {
            if (!validator.isEmail(value)) {
                throw new Error('Invalid email');
            }
        }
    },

    password: {
        type: String,   //Vaule must be text
        required: true,
        minlength: 7,
        trim: true,

        validate(value) {
            //reject passwords that contain the word "password" 
            if (value.toLowerCase().includes('password')) {
                throw new Error('Password cannot contain "password"');
            }
            //reject passwords that contain "1234567"
            if (value.includes('1234567')) {
                throw new Error('Password cannot contain "1234567"');
            }
        }
    },
    tokens: [
        {
            token: {
                type: String,
                required: true
            }
        }
    ]
});



//methods allows for us to make instance functions
userSchema.methods.toJSON = function () {
    let user = this; //grab the current user instance of the user model

    let userObject = user.toObject();

    delete userObject.password;
    delete userObject.tokens;

    return userObject;
};


// instance method
userSchema.methods.generateAuthToken = async function () {
    let user = this; //grab the current user instance of the user model

    // use the sign() function to create a token
    let token = jwt.sign(
        {_id: user.id.toString()},
        process.env.JWT_SECRET || 'abracadabra');
    
    //update th tokens login array by adding in the authentication token to token array
    user.tokens = user.tokens.concat({ token });

    //save the user with the new token
    await user.save();

    return token;
};


// static method
userSchema.statics.findByCredentials = async (email, password) => {

    let user = await mongoose.model('User').findOne({ email });

    if (!user) {
        throw new Error('Unable to login');
    }

    let isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw new Error('Unable to login');
    }

    return user;
};


// middleware
userSchema.pre('save', async function () {
    let user = this;

    if (user.isModified('password')) {
        user.password = await bcrypt.hash(user.password, 8);
    }
});


let user = mongoose.model('User', userSchema);

module.exports = user;