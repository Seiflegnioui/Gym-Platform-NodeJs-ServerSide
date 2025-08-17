const { Comment } = require("../Models/Comments");
const { Post } = require("../Models/Posts")
const { User } = require("../Models/User")


const getAllPosts = async (req, res) => {
    try {
      const posts = await Post.aggregate([
        {
          $lookup: {
            from: 'comments', 
            localField: '_id',      
            foreignField: 'post',  
            as: 'comments',          
          },
        },
        {
          $addFields: {
            commentCount: { $size: '$comments' },  
          },
        },
        {
          $project: {
            comments: 0, 
          },
        },
      ]);
  
      res.status(200).json(posts);
    } catch (error) {
      res.status(500).json(error);
    }
  };
  

const getInfinityPosts = async (req, res) => {
    const page = parseInt(req.query.page, 10) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

  
    try {
        const total = await Post.countDocuments()
      const posts = await Post.aggregate([
        { $sort: { createdAt: -1 } },
        { $skip: skip },
        { $limit: limit },
        {$lookup:{
            from: 'coaches',
            localField: 'user',
            foreignField: '_id',
            as: 'user'
        }}
      ]);
  
      res.status(200).json({posts,total});
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: 'Failed to load posts' });
    }
  };
  


const getMyposts=async(req,res)=>{
    const {_id}=req.user
    try {
        const posts = await Post.find({user:_id}).populate("user").sort({createdAt:-1})
        res.status(200).json(posts)
    } catch (error) {
        res.status(500).json(error)
    }
}




const addNewPost=async(req,res)=>{
    try {
        const {title,content} = req.body
        let postsDocuments = [];
        req.files.forEach((file)=>{
            postsDocuments = [...postsDocuments,file.filename]
        })
        console.log({title,content,documents:postsDocuments})
        const post = await new Post({
            title,content,documents:postsDocuments,user:req.user._id
        }).save()
        res.status(200).json(post)
    } catch (error) {
        res.status(500).json(error)
    }
}

const LikePost = async (req, res) => {
    try {
      const { id } = req.params;
      const {user} = req
      console.log(user)
      const updatedPost = await Post.findByIdAndUpdate({_id:id},
        { $addToSet: { likes: { _id: user._id, name: user.name } } },
        { new: true }
      );
      
      res.status(200).json(updatedPost);
    } catch (error) {
      res.status(500).json(error);
    }
  };
  
  const UnlikePost = async (req, res) => {
    try {
      const { id } = req.params;
      const user = await User.findById(req.user._id);
      
      const updatedPost = await Post.findByIdAndUpdate(
        id,
        { $pull: { likes: { _id: user._id } } },
        { new: true }
      );
      
      res.status(200).json(updatedPost);
    } catch (error) {
      res.status(500).json(error);
    }
  };
  

const getOnePost = async (req,res) => {
    const {id}=req.params
    try {
        const posts = await Post.findOne({_id:id}).populate("user")
        res.status(200).json(posts)
    } catch (error) {
        res.status(500).json(error)
    }
}

const updatePost=async(req,res)=>{
    try {
        
    } catch (error) {
        
    }
}

const deletePost =async (req,res)=>{
    try {
        
    } catch (error) {
        
    }
}

module.exports={getAllPosts,addNewPost,updatePost,deletePost,getMyposts,getInfinityPosts,getOnePost,LikePost,UnlikePost}