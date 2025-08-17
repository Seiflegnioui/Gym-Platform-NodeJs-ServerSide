const { User } = require("../Models/User");
const jwt = require("jsonwebtoken");
const { parsed } = require('dotenv').config();
const CustumLogger = require('../logs/CustumLogger')

 const userole =async (req, res, next) => {
    if (req.headers.authorization) {
        try {
            const {_id} = jwt.verify(req.headers.authorization, parsed.JWT_SECRET_KEY);
            const data = await User.findOne({_id:_id})
            if (!data.isAdmin) {
                req.user = data;
                next();
            } else {
                res.status(403).json({ error: 'You are not authorized to perform this action' });
            }
        } catch (error) {
            CustumLogger('user middleware', 'userMiddleware.js', error, new Date());
            res.status(500).json({ error: 'An internal server error occurred' });
        }
    } else {
        res.status(401).json({ error: 'Unauthorized: Missing authorization header' });
    }
};

module.exports = {userole}