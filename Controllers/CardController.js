const { emitter } = require("../events/Listeners")
const { ShopingCard } = require("../Models/ShopingCard")
const mongoose = require('mongoose');  

const CardIndex = async (req, res) => {
    try {
        const card = await ShopingCard.findOne({ user: req.user._id }).populate("user")
        console.log(card)
        if(card == null)
            return res.status(404).json("no card found");
        res.status(200).json(card)
    } catch (error) {
        res.status(500).json(error)
    }

}

const CardPost = async (req, res) => {
    try {
        const card = await ShopingCard.findOne({ user: req.user._id });
        let product;
        const collection = req.body.collection;

        if (card) {
            const updatedCard = await ShopingCard.updateOne(
                { user: req.user._id },
                { $addToSet: { [collection]: req.body.Order } },
                { new: true }
            );
            res.status(200).json(updatedCard);
            return;
        }

        product = await new ShopingCard({
            [collection]: req.body.Order,
            user: req.user._id
        }).save();

        res.status(200).json(product);
    } catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
};


const CardCancel = async (req, res) => {
    const { collection } = req.query;
    const { id } = req.params;
    console.log(collection, id);

    try {

        const card = await ShopingCard.findOneAndUpdate(
            { user: req.user._id },
            { $pull: { [collection]: { _id: id } } },
            { new: true }
        );

        if (card.supplements.length === 0 && card.materials.length === 0) {
            emitter.emit("DELETE_CARD", card._id);
        }

        res.status(200).json(card);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};






module.exports = { CardPost, CardIndex, CardCancel }