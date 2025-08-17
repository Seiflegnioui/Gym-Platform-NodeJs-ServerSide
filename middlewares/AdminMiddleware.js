const jwt = require("jsonwebtoken");
const { parsed } = require('dotenv').config();
const CustumLogger = require('../logs/CustumLogger');
const { User } = require("../Models/User");

const admin = async(req, res, next) => {
    if (req.headers.authorization) {
        try {
            const data = jwt.verify(req.headers.authorization, parsed.JWT_SECRET_KEY);
            const { _id } = data;

            const admin = await User.findOne({_id:_id})
            if(!admin){
               return res.status(401).json({ error: 'another guard' });
            }
            if (admin.isAdmin){
                next();
            } else {
                res.status(403).json({ error:'You are not authorized to perform this action'});
            }
        } catch (error) {
            CustumLogger('admin middleware', 'adminMiddleware.js', error, new Date());
            res.status(500).json({ error: 'An internal server error occurred' });
        }
    } else {
        res.status(401).json({ error: 'Unauthorized: Missing authorization header' });
    }
};

module.exports = { admin };
