//define task model
//Import mongoose so we can create a model
let mongoose = require('mongoose');

//Define task model
// a model describes the structure and rules for task documents

let task = mongoose.model('Task',{

        //title field
        title: {
            type: String, //data type is string
            required: true, //title is required
                trim: true, //remove leading and trailing whitespace
        },
        //completed field
        completed: {
            type: Boolean, //data type is boolean true or false
            default: false, //default value is false if not provided
        },

});

module.exports = task;