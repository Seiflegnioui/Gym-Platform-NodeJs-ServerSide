const fs = require('fs')
const path = require('path')
const { Supplements, validateSupplement } = require("../Models/Suplements");
const RemoveImagesFromFileSystem = require('./Features/RemoveImagesFromFileSystem');

const Supindex = async (req, res) => {
    try {
        let supplements = [];
        const { page } = req.query;
        const limit = 30;
        let skip = 0;

        const count = await Supplements.countDocuments({});

        if (page) {
            skip = (parseInt(page) - 1) * limit;
        }

        supplements = await Supplements.aggregate([
            { $match: { qty: { $ne: 0 } } },  
            { $skip: skip },                
            { $limit: limit },
            {$sort:{createdAt:-1}}               
        ]);
        
        res.status(200).json({ supplements, count });
    } catch (error) {
        console.error('Error fetching supplements:', error);
        res.status(500).json({ message: 'Error fetching supplements', error: error.message });
    }
}


const Supadd = async (req, res) => {
    try {
        const files = req.files;

        const { error } = validateSupplement({ ...req.body, images: files });
        if (error) {
            return res.status(422).send(error.details[0].message);
        }

        const newSupplement = new Supplements({
            name: req.body.name,
            description: req.body.description,
            price: req.body.price,
            discount: req.body.discount,
            sup_category: req.body.sup_category,
            qty: req.body.qty,
            image: req.files[0].filename,
            images: [files[1].filename, files[2].filename, files[3].filename],
            g_rating: 50
        });

        const savedSupplement = await newSupplement.save();

        res.status(200).json(savedSupplement);
    } catch (error) {
        console.error(error);
        res.status(400).json(error); 
    }
}

const Supedit = async (req, res) => {
    const { id } = req.params;
    try {
        const supplement = await Supplements.findOne({ _id: id })
        res.status(200).json(supplement)
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })
    }
}

const SupRecommandations = async (req, res) => {
    const { category } = req.params;
    try {
        const supplements = await Supplements.find({ sup_category: category }).limit(3)
        res.status(200).json(supplements)
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })
    }
}

const Supupdate = async (req, res) => {
    const { id } = req.params;
    const { name, description, g_rating, sup_category, price, discount, qty, imagesOrder } = req.body;
    const files = req.files || [];

    try {
        const oldSup = await Supplements.findOne({ _id: id });

        const updateData = {
            name,
            description,
            discount,
            price,
            g_rating,
            qty,
            sup_category,
        };

        let updatedImages = [oldSup.images[0], oldSup.images[1], oldSup.images[2]];
        let updatedImage = oldSup.image;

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


        const supplement = await Supplements.findByIdAndUpdate(id, { $set: updateData }, { new: true });

        if (!supplement) {
            return res.status(404).json({ message: 'Supplement not found' });
        }

        res.status(200).json(supplement);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal server error' });
    }
};

const Supdelete = async (req, res) => {
    const { id } = req.params;
    try {
        const supplement = await Supplements.findByIdAndDelete({ _id: id })
        RemoveImagesFromFileSystem(supplement,'Supplements')
        res.status(200).json(supplement)
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })

    }

}



module.exports = {
    Supindex, Supadd, Supdelete, Supedit, Supupdate,SupRecommandations
}