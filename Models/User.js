const Joi = require("joi"); 
const passwordComplexity = require("joi-password-complexity"); 
const { Schema, model } = require("mongoose");
const jwt =require('jsonwebtoken')
const {parsed}=require('dotenv').config()

const UserSchema = new Schema({
    name: { type: String, required: true, maxLength: 30 },
    email: { type: String, required: true, maxLength: 30 },
    confirmed: { type: Boolean, default: false },
    password: { type: String, required: true, minLength: 8, maxLength: 200 },
    datenaiss: { type: Date, required: true },
    image: { type: String,default:"defaultpic.jpg" },
    pays: { type: String },
    isAdmin: { type: Boolean, default: false }
}, { timestamps: true });

UserSchema.methods.CreateJwt=function(){
    const token= jwt.sign({_id:this._id},parsed.JWT_SECRET_KEY)
    return token
}
const User = model('User', UserSchema);

const complexityOptions = {
    min: 8,
    max: 200,
    lowerCase: 1,
    upperCase: 1,
    numeric: 1,
    symbol: 1,
    requirementCount: 2,
};


const imageExtension = Joi.string().regex(/(jpg|png)$/i);

function validateUser(user) {
    const schema = Joi.object({
        name: Joi.string().min(1).max(55).required(),
        email: Joi.string().min(5).max(255).required().email(),
        image: imageExtension,
        pays: Joi.string(),
        datenaiss: Joi.date().required(),
        password: passwordComplexity(complexityOptions),
    });
    
    return schema.validate(user);
}

function validateUserLogin(user) {
    const schema = Joi.object({
        email: Joi.string().min(5).max(255).required().email(),
        password: passwordComplexity(complexityOptions),
    });
    
    return schema.validate(user);
}


module.exports = { User, validateUser,validateUserLogin };
