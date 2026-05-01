let jwt = require('jsonwebtoken');
let User = require('../db/models/user');

let authenticate = async (req, res, next) => {
    try {
        let token = req.header('Authorization').replace('Bearer ', '');
        let decoded = jwt.verify(token, process.env.JWT_SECRET);
        let user = await User.findById({ _id: decoded._id, 'tokens.token': token });

        //if user is not found
        if (!user) {
            throw new Error();
        }
        else {
            req.token = token;
            req.user = user;
            next();
        }
        
    } catch (error) {
        res.status(401).send({ error: 'Please authenticate.' });
    }
};

module.exports = authenticate;