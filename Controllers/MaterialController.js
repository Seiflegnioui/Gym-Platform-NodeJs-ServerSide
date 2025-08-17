const { Material } = require("../Models/Material");
const MatrialCategories = require("../Models/MaterialCategories");
const RemoveImagesFromFileSystem = require('./Features/RemoveImagesFromFileSystem');

const MaterialIndex = async (req, res) => {
    try {
        const { page } = req.query;
        const limit = 30;
        let skip = 0;

        const count = await Material.countDocuments({});

        if (page) {
            skip = (parseInt(page) - 1) * limit;
        }

        const materials = await Material.aggregate([
            { $match: { qty: { $ne: 0 } } },  
            {
                $lookup: {
                    from: 'materialcategories',
                    localField: 'materialcategory',
                    foreignField: '_id',
                    as: 'materialcategory'
                }
            },
            { $skip: skip },
            { $limit: limit }
        ]);

        res.status(200).json({ materials, count });
    } catch (error) {
        console.error('Error fetching materials:', error);
        res.status(500).json({ message: 'Error fetching materials', error: error.message });
    }
}

const MatRecommandations = async (req, res) => {
    const { category } = req.params;
    try {
        const materials = await Material.find({ materialcategory: category }).limit(3)
        res.status(200).json(materials)
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })
    }
}

const MaterialPost = async (req, res) => {
    try {
        const files = req.files;

        // const { error } = validateSupplement({ ...req.body, images: files });
        // if (error) {
        //     return res.status(422).send(error.details[0].message);
        // }

        const newMaterial = new Material({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            discount: req.body.discount,
            weight: req.body.weight,
            materialcategory: req.body.materialcategory,
            qty: req.body.qty,
            image: req.files[0].filename,
            images: [files[1].filename, files[2].filename, files[3].filename],
            g_rating: 50
        });

        const savedMaterial = await newMaterial.save();

        res.status(200).json(savedMaterial);
    } catch (error) {
        console.error(error);
        res.status(400).json(error); 
    }
    console.log(req.body)
}

const MaterialEdit = async (req, res) => {
    const { id } = req.params;
    try {
        const material = await Material.findOne({ _id: id })
        const category = await MatrialCategories.findOne({_id:material.materialcategory})
        const payload = {material,category}
        res.status(200).json(payload)
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })
    }
}

const MaterialDelete = async (req, res) => {
    const { id } = req.params;
    try {
        const material = await Material.findByIdAndDelete({ _id: id })
        RemoveImagesFromFileSystem(material,'Materials')
        res.status(200).json(material)
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })

    }
}

const MaterialPut = async (req, res) => {

    const { id } = req.params;
    const { name, description, g_rating, materialcategory, price, weight,discount, qty, imagesOrder } = req.body;
    const files = req.files || [];

    try {
        const oldMaterial = await Material.findOne({ _id: id });
        if (!oldMaterial) {
            return res.status(404).json({ message: 'Material not found' });
        }
        const updateData = {
            name,
            description,
            discount,
            price,
            g_rating,
            qty,
            weight,
            materialcategory
        };

        let updatedImages = [oldMaterial.images[0], oldMaterial.images[1], oldMaterial.images[2]];
        let updatedImage = oldMaterial.image;

        if (imagesOrder) {

            JSON.parse(imagesOrder).forEach((index, i) => {
                if (index == 0) {
                    updatedImage = files[i].filename
                }
                if (index > 0 && files[i]) {
                    updatedImages[index - 1] = files[i].filename;
                }
            });
        }

        updateData.image = updatedImage
        updateData.images = updatedImages

        console.log(updateData);

        const material = await Material.findByIdAndUpdate(id, { $set: updateData }, { new: true });

       

        res.status(200).json(material);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }

}
module.exports = { MaterialEdit, MaterialDelete, MaterialIndex, MaterialPost, MaterialPut,MatRecommandations }