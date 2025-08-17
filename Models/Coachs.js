const Joi = require("joi"); 
const passwordComplexity = require("joi-password-complexity"); 
const { Schema, model } = require("mongoose");
const jwt =require('jsonwebtoken')
const {parsed}=require('dotenv').config()

const CoachSchema = new Schema({
    name: { type: String, required: true, maxLength: 30 },
    email: { type: String, required: true, maxLength: 30 },
    password: { type: String, default: null, minLength: 8, maxLength: 200 },
    datenaiss: { type: Date, required: true },
    image: { type: String },
    cin: { type: String },
    pays: { type: String },
    city: { type: String },
    phone: { type: String },
    address: { type: String },
    height: { type: String },
    weight: { type: String },
    experiences: { type: String },
    pending: { type: Boolean,default:false },
    certificates: { type: String },
    about: { type: String },
    gyms: {
        type: [String],
        required: true,
    },
}, { timestamps: true });

const Coach = model('Coach', CoachSchema);

CoachSchema.methods.CreateJwt=function(){
    const token= jwt.sign({_id:this._id},parsed.JWT_SECRET_KEY)
    return token
}

const complexityOptions = {
    min: 8,
    max: 200,
    lowerCase: 1,
    upperCase: 1,
    numeric: 1,
    symbol: 1,
    requirementCount: 2,
};


const certificates = Joi.string().regex(/(pdf|pdf)$/i);

function validateCoach(coach) {
    const schema = Joi.object({
        name: Joi.string().min(1).max(55).required(),
        email: Joi.string().min(5).max(255).required().email(),
        certificates: certificates,
        pays: Joi.string(),
        city: Joi.string(),
        datenaiss: Joi.date().required(),
        password: passwordComplexity(complexityOptions),
    });
    
    return schema.validate(coach);
}




module.exports = { Coach, validateCoach };
