const jwt = require("jsonwebtoken");
const { parsed } = require('dotenv').config();
const CustumLogger = require('../logs/CustumLogger');
const { User } = require("../Models/User");
const { Coach } = require("../Models/Coachs");

const coach = async(req, res, next) => {
    if (req.headers.authorization) {
        try {
            const data = jwt.verify(req.headers.authorization, parsed.JWT_SECRET_KEY);
            const { _id } = data;

            const user = await User.findOne({_id:_id})
            const coach = await Coach.findOne({_id:_id})
            
            if (!user && coach){
                req.user = coach
                next();
            } else {
                res.status(403).json({ error:'You are not authorized to perform this action another guard'});
            }
        } catch (error) {
            CustumLogger('Coach middleware', 'CoachMiddleware.js', error, new Date());
            res.status(500).json({ error: 'An internal server error occurred' });
        }
    } else {
        res.status(401).json({ error: 'Unauthorized: Missing authorization header' });
    }
};

module.exports = coach ;
