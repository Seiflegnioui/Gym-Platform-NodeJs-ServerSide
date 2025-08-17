const sendCoachRequestMail = require("../Mail/SendCoachMail");
const { Coach } = require("../Models/Coachs");
const bcrypt = require("bcrypt")
const crypto = require('crypto');
const jwt =require('jsonwebtoken')
const {parsed}=require('dotenv').config()


const currentCoach = async (req,res)=>{
    res.status(200).json(req.user)
}

const RequestCoach = async (req,res)=>{
    const {name,email,datenaiss,cin,pays,city,phone,address,height,weight,experiences,about,gyms} = req.body
    try {
        const gymsArray = gyms.split(",")
        const image = req.files.image[0].filename ? req.files.image[0].filename : "defaultpic.jpg"
        const coach = await new Coach({
            name,email,datenaiss,cin,pays,address,height,weight,experiences,about,gyms:gymsArray,image,city,phone
        }).save()
        res.status(200).json(coach)
        console.log(req.files)

    } catch (error) {
        res.status(500).json()
        
    }
}

const GetAll = async (req,res)=>{
    try {
       const coachs = await Coach.find({password:null}).sort({ createdAt: -1 });
        res.status(200).json(coachs)
    } catch (error) {
        res.status(500).json(error)
        
    }
}

const GetAcceptedCoachs= async (req,res)=>{
    try {
       const coachs = await Coach.find({password:{$ne:null}}).sort({ createdAt: -1 });
        res.status(200).json(coachs)
    } catch (error) {
        res.status(500).json(error)
        
    }
}

const getOneCoach = async (req, res) => {
    const { id } = req.params;
    try {
        const coach = await Coach.findOne({_id: id })
        res.status(200).json(coach)
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })
    }
}

const sendSmsAndEmail = async (req, res) => {
    const { id } = req.params;
    try {
        const coach = await Coach.findOne({ _id: id })
        await Coach.updateOne({ _id: id },{$set:{"pending":true}})
        await sendCoachRequestMail(coach,req.body.message)
        res.status(200).json(coach)
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })
    }
}

const RejectCoach = async (req,res)=>{
    const { id } = req.params;
    const message = "Thank you very much for sending us your request. We appreciate the time and effort you put into your application. Please be assured that we have received your submission and it is currently under review.We understand how important this is to you, and we are diligently working to process all requests as quickly as possible. We apologize for any inconvenience or delay you may experience during this period. Your patience and understanding are greatly appreciated.Should you have any further questions or need additional information, please do not hesitate to reach out to us. We will keep you updated on the progress and inform you of any next steps.Thank you once again for your interest and for entrusting us with your application."
    try {
        const coach = await Coach.findByIdAndDelete({ _id: id })
        await sendCoachRequestMail(coach,message)
        res.status(200).json(coach)
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })

    }
}

const GenerateAccount = async (req,res)=>{
    const { id } = req.params;
    try {
        const salt = await bcrypt.genSalt(10)
        const pwd =crypto.randomBytes(8).toString('hex')
        const password = await bcrypt.hash(pwd,salt)
        console.log(pwd)
        const coach = await Coach.updateOne({ _id: id },{$set:{"password":password}})
        const message = `here is you account password: ${pwd}, email: ${coach.email} go to http://localhost:3000/coach/login`
        await sendCoachRequestMail(coach,message)
        res.status(200).json({"password":pwd,"email":coach.email})
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })

    }
}

const CoachLogin =async (req, res)=>{
    const {email, password} = req.body
    console.log(req.body)
    try{
        const coach  = await Coach.findOne({$and:[{"email":email},{"password":{$ne:null}}]})
        if(!coach)
            return res.status(422).json('email or password is incorrect');
        const isValid = await bcrypt.compare(password,coach.password)
        console.log(isValid)
        if(!isValid)
            return res.status(422).json('email or password is incorrect !');

        const token= jwt.sign({_id:coach._id},parsed.JWT_SECRET_KEY)

        res.status(200).header('Authorization',token).send("loged!")

    }catch(err){
        res.status(500).json('Server Error 500 !');
    }
}

module.exports = {RequestCoach,GetAll,getOneCoach,sendSmsAndEmail,RejectCoach,GenerateAccount,currentCoach,CoachLogin}