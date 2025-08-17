const  MaterialCategories  = require("../Models/MaterialCategories")

const MaterialCatIndex=async(req,res)=>{
    try {
        const MatCats = await MaterialCategories.find()
        res.status(200).json(MatCats)
    } catch (error) {
        res.status(500).json(error)
    }

}

const MaterialCatPost=async(req,res)=>{
    const {name,description,icon}=req.body
    try {
        const MatCat = await new MaterialCategories({
            name,description,icon
        }).save()
        res.status(200).json(MatCat)
    } catch (error) {
        res.status(500).json(error)
    }
}

const MaterialCatEdit=async(req,res)=>{
    const {id}=req.params;
    try {
        const MatCat = await MaterialCategories.findOne({_id:id})
        res.status(200).json(MatCats)
    } catch (error) {
        res.status(500).json(error)
    }
}

const MaterialCatDelete=async(req,res)=>{
    const {id}=req.params;
    try {
        const MatCat = await MaterialCategories.findByIdAndDelete({_id:id})
        res.status(200).json(MatCat)
    } catch (error) {
        res.status(500).json(error)
    }
}

const MaterialCatPut=async(req,res)=>{
    const {id}=req.params;
    const {name,description,icon}=req.body
    try {
        const MatCat = await MaterialCategories.findByIdAndDelete({id},{$set:{
            name,description,icon
        }})

        res.status(200).json(MatCat)
    } catch (error) {
        res.status(500).json(error)
    }
}
module.exports={MaterialCatEdit,MaterialCatDelete,MaterialCatIndex,MaterialCatPost,MaterialCatPut}