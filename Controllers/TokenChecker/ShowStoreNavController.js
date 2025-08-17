const jwt = require('jsonwebtoken')
const {parsed} = require('dotenv')
const { User } = require('../../Models/User')

const StoreNav =  async (req,res)=> {

    try {
        if(req.headers.Authorization){
            const payload = await jwt.verify(req.headers.Authorization,parsed.JWT_SECRET_KEY)
            const user = await User.find({_id:payload._id});
            res.status(200).json(user);
        }else{
            res.status(403).json("Unauthoticated")
        }
    } catch (error) {
        
    }
}
module.export = {StoreNav};