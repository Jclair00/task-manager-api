//Connect to MongoDB Atlas using Mongoose
//Import mongoose library
let mongoose = require('mongoose');

//Load environment variables from .env file 
require('dotenv').config();

//connect Mongoose to MongoDB Atlas using the connection string
mongoose.connect(process.env.MONGODB_URL)
.then(()=>{
    //If the connection is successful
    console.log('Connected to MongoDB Atlas');
})
.catch((error)=>{
    //If connection error happens
    console.error('Error connecting to MongoDB Atlas:', error);
});