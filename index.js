// Import express
const express = require('express');

// Run DB connection
require('./db/mongoose');

// Load env variables
require('dotenv').config();

const path = require('path');



// Import routers
const userRouter = require('./routers/userRouter');
const taskRouter = require('./routers/taskRouter');

// Create app
let app = express();

// Port
let port = process.env.PORT || 3000;

//use app.use to use a middleware function
//app.use((req, res, next) => {
    //console.log(req.method, req.path);
    //next();
    //if we wanted to shut down get requests
    //if (req.method === 'GET') {
       // res.send('GET requests are disabled');
    //}
   // else {
           // next();
    //}
//});

//app.use to display maintenance message
//app.use((req, res, next) => {
    //res.status(503).send('Site is currently down for maintenance.');
//});

// Middleware to parse incoming JSON
app.use(express.json());

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Use routers
app.use(userRouter);
app.use(taskRouter);

// Home route
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(port, () => {
    console.log(`Server is live on port ${port}`);
});