const guest =(req,res,next)=>{
    if(req.headers.authorization){
        res.status(401).json({error:'this action only available for guests'})
    }else{
        next()
    }
} 

module.exports=guest