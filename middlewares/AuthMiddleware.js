const jwt = require("jsonwebtoken")
const { User } = require("../Models/User")
const { Coach } = require("../Models/Coachs")
const { parsed } = require('dotenv').config()


const auth = async (req, res, next) => {
    if (req.headers.authorization) {
        try {
            const { _id } = jwt.verify(req.headers.authorization, parsed.JWT_SECRET_KEY)
            const user = await User.findOne({ _id: _id }).select('-password')
            const coach = await Coach.findOne({ _id: _id }).select('-password')

            if (!user && coach) {
                req.user = coach
            } else if (user && !coach) {
                req.user = user
            }
            next()
        } catch (error) {
            res.status(401).json({ error: "Token Invalid!"})
        }
    } else {
        res.status(401).json({ error: "Access denied" })
    }

}

module.exports = auth