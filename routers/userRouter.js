//Import express
const express = require('express');

require('dotenv').config();

//Import models
let User = require('../db/models/user');

let authenticate = require('../middleware/auth')

//Create a new router
const router = new express.Router();


//CREATE USER - Signup Route
router.post('/users', async (req, res) => {
    console.log(req.body);

    let user = new User(req.body);
    

    try {
        await user.save();
        let token = await user.generateAuthToken();
        res.status(201).send({ user, token });
    }
    catch(error) {
        if (error.code == 11000) {
            return res.status(400).send('Email already exists');
        }
        res.status(400).send(error.message);
    }
});


//LOGIN
router.post('/users/login', async (req, res) => {
    try {
        let user = await User.findByCredentials(req.body.email, req.body.password);

        //genrate autherization token for the user
        let token = await user.generateAuthToken();
        res.send({ user, token });
    }
    catch(error) {
        res.status(400).send(error.message);
    }
});

//display the user that is logged in
router.get('/users/me', authenticate, async (req, res) => {
    res.send(req.user);
});

//GET all users
router.get('/users',authenticate, async (req, res) => {
    try {
        //find all th users documents in the users collection
        let users = await User.find({});
        
        //send back to JSON
        res.send(users);
    }
    catch(error) {
        res.status(500).send(error.message);
    }
});


//GET user by ID
router.get('/users/:id', async (req, res) => {
    let id = req.params.id;

    try {
        let user = await User.findById(id);

        if (!user) {
            return res.status(404).send('User not found');
        }

        res.send(user);
    }
    catch(error) {
        res.status(400).send(error.message);
    }
});


//UPDATE user
router.patch('/users/:id', async (req, res) => {

    let updates = Object.keys(req.body);
    let allowedUpdates = ['name','age','email','password'];
    let isValidOperation = updates.every(update => allowedUpdates.includes(update));

    if (!isValidOperation) {
        return res.status(400).send('Invalid updates!');
    }

    try {
        let user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).send('User not found');
        }

        updates.forEach(update => user[update] = req.body[update]);

        await user.save();

        res.send(user);
    }
    catch(error) {
        res.status(400).send(error.message);
    }
});


//DELETE user
router.delete('/users/:id', async (req, res) => {
    let id = req.params.id;

    try {
        let user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).send('User not found');
        }

        res.send(user);
    }
    catch(error) {
        res.status(500).send(error.message);
    }
});


//GET PROFILE
router.get('/users/me', async (req, res) => {
    try {
        let user = { name: 'John Doe', email: 'john.doe@example.com' };
        res.send(user);
    }
    catch(error) {
        res.status(400).send(error.message);
    }
});

// logout route
router.post('/users/logout', authenticate, async(req, res) => {
    try
    {
        req.user.tokens = req.user.tokens.filter((token) => {
            return token.token !== req.token;
        });
        await req.user.save();
        res.send('Logged out successfully');
    }
    catch(error)
    {
        res.status(500).send();
    }
});

// logout All clear the array of tokens
router.post('/users/logoutAll', authenticate, async(req, res) => {
    try
    {
        req.user.tokens = [];
        await req.user.save();
        res.send();
    }
    catch(error)
    {
        res.status(500).send();
    }
});


module.exports = router;