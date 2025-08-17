const { default: mongoose } = require("mongoose");

const MaterialCategoriesSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
        minLength: 200,
        maxLength: 900
    },
    icon:{
        type:String,
        required:true,
    },
})

const MatrialCategories = mongoose.model('MaterialCategories',MaterialCategoriesSchema)

module.exports= MatrialCategories