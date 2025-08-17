const mongoose = require('mongoose');
const { Supplements, SeederSup } = require("./Suplements");
const { MaterialSeeder } = require("./Material");

const ShCardSchema = new mongoose.Schema({
    supplements: {
        type: [Object],
    },
    materials: {
        type: [Object],
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, { timestamps: true });

const ShopingCard = mongoose.model('ShopingCard', ShCardSchema);

const CardSeeder = async () => {
    try {
        await new ShopingCard({
            supplements: [
                await SeederSup()
            ],
            materials: [
               await MaterialSeeder
            ],
            user: "668095ad4430e72b21126588"
        }).save();
        console.log("added");
    } catch (error) {
        console.error("something wrong", error);
    }
};

module.exports = { ShopingCard, CardSeeder };
