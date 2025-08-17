const { default: mongoose } = require("mongoose");

const PostSchema = new mongoose.Schema({
    title:{
        type: String,
        required : true
    },
    content:{
        type: String,
        required : true

    },
    documents:{
        type: [String],
    },
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Coach",
        required:true
    },
    likes:{
        type:[Object],
        ref:'User'
    }
    
},{ timestamps: true })

const Post = mongoose.model('Post',PostSchema);


module.exports = {Post}