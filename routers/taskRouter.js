//Import express
const express = require('express');

let Task = require('../db/models/task');

//Create a new router
const router = new express.Router();

//TASK ROUTES
/*
POST /tasks //create task
GET  /tasks //reading all the tasks
GET  /tasks/:id ..reading a single task
PATCH /tasks/:id
DELETE /tasks/:id
*/
//create task
router.post('/tasks', async (req, res) => {
    console.log(req.body); // Log the incoming request body
    
    //Create a new task from JSON body sent by Postman
    let task = new Task(req.body);

    try {
        //Save the task to the database
        await task.save();

        //send created task with a status code of 201
        res.status(201).send(task); //201 Created
    }
    catch(error) {
        //If there's an error, send a 400 Bad Request status code and the error message
        res.status(400).send(error.message);
    }
});

//get all tasks
router.get('/tasks', async (req, res) => {
    try {
        //Find all tasks in the database
        let tasks = await Task.find({});

        //Send the list of tasks back to the client as JSON
        res.send(tasks);
    }
    catch(error) {
        //If there's an error, send a 500 Internal Server Error status code and the error message
        res.status(500).send(error.message);
    }
});

module.exports = router;

//get task by ID
router.get('/tasks/:id', async (req, res) => {
    let id = req.params.id; //Get the task ID from the URL parameters

    try {
        //Find the task by ID in the database
        let task = await Task.findById(id);

        if (!task) {
            //If no task is found, send a 404 Not Found status code and a message
            return res.status(404).send('Task not found');
        }

        //Send the found task back to the client as JSON
        res.send(task);
    }
    catch(error) {
        //If there's an error, send a 500 Internal Server Error status code and the error message
        res.status(500).send(error.message);
    }
});

/*
PATCH /tasks/:id
DELETE /tasks/:id
*/

/*
POST /tasks //create task
GET  /tasks //reading all the tasks
GET  /tasks/:id ..reading a single task
PATCH /tasks/:id
DELETE /tasks/:id
*/

//Delete a task by ID
router.delete('/tasks/:id', async (req, res) => {
    let id = req.params.id; //Get the task ID from the URL parameters

    try {
        //Find the task by ID and delete it from the database
        let task = await Task.findByIdAndDelete(id);

        //If no task is found, send a 404 Not Found status code
        if (!task) {
            return res.status(404).send('Task not found');
        }

        //Send the deleted task back to the client as JSON
        res.send(task);
    }
    catch(error) {
        //If there's an error, send a 400 Bad Request status code and the error message
        res.status(400).send(error.message);
    }
});

//Update a task by ID
router.patch('/tasks/:id', async (req, res) => {
    let id = req.params.id; //Get the task ID from the URL parameters
    let updates = Object.keys(req.body); //Get the fields to update from the request body
    let allowedUpdates = ['description', 'completed']; //Define which fields are allowed to be updated
    let isValidOperation = updates.every((update) => allowedUpdates.includes(update)); //Check if all updates are valid

    if (!isValidOperation) {
        //If there's an invalid update, send a 400 Bad Request status code and a message
        return res.status(400).send('Invalid updates!');
    }

    try {
        //Find the task by ID and update it with the new data from the request body
        let task = await Task.findById(id);

        if (!task) {
            //If no task is found, send a 404 Not Found status code and a message
            return res.status(404).send('Task not found');
        }

        //Update the task with the new data from the request body
        updates.forEach((update) => (task[update] = req.body[update]));
        await task.save(); //Save the updated task to the database

        //Send the updated task back to the client as JSON
        res.send(task);
    }
    catch(error) {
        //If there's an error, send a 400 Bad Request status code and the error message
        res.status(400).send(error.message);
    }
});
