const { Coach } = require("../Models/Coachs")
const { Comment } = require("../Models/Comments")
const { Post } = require("../Models/Posts")


const getPostComments = async (req,res)=>{
    const {id} = req.params
    try {
       
        const comments = await Comment.find({post:id}).populate('user')
        res.status(200).json(comments)
    } catch (error) {
        res.status(500).json(error)
        
    }
}

const addNewComments = async(req,res)=>{
    const {id} = req.params
    try {
       
        const comment = await new Comment({
            post:id,
            user:req.user._id,
            content:req.body.content
        }).save()
        res.status(200).json(comment)
    } catch (error) {
        res.status(500).json(error)
        
    }

}
module.exports = {getPostComments,addNewComments}