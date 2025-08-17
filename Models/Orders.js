const { default: mongoose } = require("mongoose");

const OrderSchema = new mongoose.Schema({
    n_command:{
        type:Number,
        required : true
    },
    supplements:{
        type: [Object],
    },
    materials:{
        type: [Object],
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    approved:{
        type:Boolean,
        default:false
    },
    Delevred:{
        type:Boolean,
        default:false
    },
    city:{
        type:String,
        required:true
    },
    country:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        required:true
    },
    address:{
        type:String,
        required:true
    },
    region:{
        type:String,
        required:true
    },
    postal:{
        type:String,
        required:true
    }
},{ timestamps: true })

const Order = mongoose.model('Order',OrderSchema);


module.exports = {Order}