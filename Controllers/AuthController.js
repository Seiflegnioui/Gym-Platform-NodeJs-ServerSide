const EmailCodes = require("../Models/EmailCodes")
const { User, validateUser, validateUserLogin } = require("../Models/User")
const jwt = require("jsonwebtoken")
const bcrypt = require("bcrypt")
const sendVerificationMail = require("../Mail/SendVerificationMail");
const { parsed } = require('dotenv').config()
const lo = require('lodash');
const CustumLogger = require("../logs/CustumLogger");
const sendCoachRequestMailer = require("../Mail/SendCoachMail");
const SendContactEmailer = require("../Mail/ContactMail");

const LoginDebuger = require('debug')('login')



const signup = async (req, res) => {
    try {
        const { error } = validateUser(req.body);
        if (error) {
            console.log(req.body);
            return res.status(422).send(error.details[0].message);
        }
        
        const { email, password, name, pays, datenaiss } = req.body;
        const isNotUnique = await User.findOne({ email: email })
        if (isNotUnique) {
            return res.status(400).json({ errorunique: 'email is already has account' });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedpw = await bcrypt.hash(password, salt);


        const user = new User({
            name,
            email,
            password: hashedpw,
            pays,
            datenaiss,
            image: req.file.filename && req.file.filename  
        });

        await user.save();
        res.status(200).json(user);

    } catch (error) {
        res.status(500).send(error.message);
        CustumLogger('signup', 'authController.js/signup', error, new Date())

    }
};


const login = async (req, res) => {
    try {
        const { error } = validateUserLogin(req.body);
        if (error) {
            return res.status(422).send(error.details[0].message);
        }
        const { email, password } = req.body
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ error: "email or password is wrong" })
        }

        const isValid = await bcrypt.compare(password, user.password)
        if (!isValid) {
            return res.status(400).json({ error: 'email or password is incorrect! ' })
        }
        if (!user.confirmed) {
            return res.status(400).json({ error: 'you must validate your email' })
        }

        const token = user.CreateJwt()
        LoginDebuger(token)

        res.header('Authorization', token).json(lo.pick(user, ['name', 'email', 'isAdmin']))
    } catch (error) {
        CustumLogger('login', 'authController.js/login', error, new Date())
    }
}

const confirm = async (req, res) => {
    try {
        let { id } = req.params;

        const user = await User.findOne({ _id: id });
        if (user) {

            const userCode = await EmailCodes.find({ user: id });

            var randomcode = [
                Math.floor(Math.random() * 6),
                Math.floor(Math.random() * 6),
                Math.floor(Math.random() * 6),
                Math.floor(Math.random() * 6),
                Math.floor(Math.random() * 6),
                Math.floor(Math.random() * 6)
            ];
            const codestring = randomcode.join('');
            const code = parseInt(codestring);

            if (userCode.length === 0) {
                const newCode = new EmailCodes({
                    code,
                    user: id
                });
                await newCode.save();

                sendVerificationMail(user, code);
                res.json({ newCode }).status(200);
            } else {
                const updatedCode = await EmailCodes.findOneAndUpdate(
                    { user: id },
                    { $set: { code } },
                    { new: true }
                );
                sendVerificationMail(user, code);
                res.json({ updatedCode }).status(200);
            }
        } else {
            res.status(401).json({ error: 'it looks like u tryna do something wrong' })
        }
    } catch (error) {
        res.status(404).json({ error: "not found" });
    }
}

const verifyCode = async (req, res) => {
    console.log(req.body);
    try {
        const { verificationCode, id } = req.body;

        const userCode = await EmailCodes.findOne({ user: id });
        if (!userCode) {
            return res.status(401).json({ status: 'error', message: 'User code not found' });
        }

        const code = parseInt(verificationCode)
        if (userCode.code !== code) {

            return res.status(401).json({ status: 'error', message: 'Invalid verification code' });
        }


        const user = await User.findOneAndUpdate(
            { _id: id },
            { $set: { confirmed: true } },
            { new: true }
        );

        console.log(user);

        await EmailCodes.deleteOne({ user: id });

        return res.status(200).json({ status: 'success', message: 'Email confirmed', user });
    } catch (error) {
        CustumLogger('verifyCode', 'authController.js/VerifyCode', error, new Date())
        return res.status(500).json({ status: 'error', message: 'Internal server error', error });

    }
}

const user = async (req, res) => {
    const user = req.user
  
    try {
        // const user = await User.find({_id}).select('-password')
        res.status(200).json({ user: [user] })
    } catch (error) {
        res.status(500).json({ err })

    }
}

const SendContactEmail = async(req,res)=>{
    const {message,email,name}=req.body
    try {
        console.log({name,email,message})
        SendContactEmailer([name,email,message])
        res.status(200).json([name,email,message])
    } catch (error) {
        res.status(500).json(error)
    }
}



module.exports = {
    signup, login, confirm, verifyCode, user,SendContactEmail
}