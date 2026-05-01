// check if connection and models files are working properly
//Run the database connection file
require('./db/mongoose');

//Import the models
let User = require('./db/models/user');
let Task = require('./db/models/task');

async function runTest() {
    try{

        //Create a new user document using the User model
        let user = new User({
            name: 'Jamal Clair',
            age: 44,
            email: 'jamal.clair@example.com',
            password: 'passTest1'
        });

        //Save the user document to MongoDB Atlas
        await user.save();
        console.log('User saved successfully:');
        console.log(user)

        //Create a new user document using the User model
        let task = new Task({
            title: 'Learn how to create Mongoose DB models'
            
        });

        //Save the user document to MongoDB Atlas
        await task.save();
        console.log('User saved successfully:');
        console.log(task)

    }
    catch(error){
        console.log('error', error.message);
    }
}

//Execute runTest
runTest();