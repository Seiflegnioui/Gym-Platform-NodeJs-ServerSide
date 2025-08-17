const { default: mongoose } = require("mongoose");

const notificationSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        default:null
    },
    document:{
        type:String,
        default:null
    },
    seen:{
        type:Boolean,
        default:false
    }
},{timestamps:true})

const Notification = mongoose.model("Notification",notificationSchema)
module.exports = {Notification}