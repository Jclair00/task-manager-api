/*
	Every express action will be one of two things:

	1. publicly accessible

	2. be behind authentication and you will have to login to use the action
	
	The only two routes that will be public will be the login route and the sign up route

	All other actions will require authentication

	We will use JSON Web Tokens (JWT) in addition to our user Logins

	We can have tokens expire after a certain amount of time

*/

let jwt = require('jsonwebtoken');

// create a simple async function to test
let myFunction = async() => { 
	//use the sign() function
		// takes three arguments
		// 1. data that will be embedded in the token - user's id
		// 2. provide a series of characters used to 'sign the token'
		// 3. options for using the token - use expiresIn to set the time before the token expires
		let token = jwt.sign({_id:'abc123'}, 'abracadabra',{expiresIn: '1 day'});


	

	// the token generated is broken up into 3 parts - separated by periods
		// 1. header
		// 2. body (test the body content at base64decode.org - decode gives the data embedded and a timestamp
		// 3. signature (used to verify)

		console.log(token);
	
	
	// next we can verify the token
	let data = jwt.verify(token,'abracadabra');
	console.log(data);
	
};

myFunction();