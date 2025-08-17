const { default: mongoose } = require("mongoose");
const MatrialCategories = require("./MaterialCategories");


const MaterialSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 200
    },
    description: {
        type: String,
        required: true,
        minLength: 200,
        maxLength: 900
    },
    qty: {
        type: Number,
        required: true
    },
    weight: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    materialcategory: {
        type: mongoose.Schema.Types.ObjectId,
        ref:'materielcategories',
        required: true,
    },
    image: {
        type: String,
        required: true
    },
    images: {
        type: [String],
        required: true,
        validate: [(val) => val.length === 3, 'Images array must contain exactly 3 items']
    },
    discount: {
        type: Number,
        default: 0
    },
    g_rating: {
        type: Number,
        default: 0
    },
})


const Material = mongoose.model('Material',MaterialSchema)

const MaterialSeeder = async () => {
    try {
        const cats = await MatrialCategories.find();
        const length = await MatrialCategories.countDocuments();

        for (let i = 0; i < 4; i++) {
            const randomIndex = Math.floor(Math.random() * length);
            
            // Create a new material with the selected category
            const obj = await new Material({
                name: `material ${i}`,
                description: `The statemanager is a utility class that wraps around the base Select and each Select variant to expose inputValue and value as controllable props. For more detailed information on these props and their usage please see the controlled props section. The statemanager is a utility class that wraps around The statemanager is a utility class that wraps aroundThe statemanager is a utility class that wraps around of the advanced page. ${i}`,
                price: 99,
                weight: 987,
                discount: 99,
                g_rating: 99,
                qty: 99,
                materialcategory: cats[randomIndex]._id,  // Use the category ID
                image: 'image-1719676678105-333099376.jpg',
                images: [
                    'images-1721340997023-590444033.jpg',
                    'images-1721340997023-590444033.jpg',
                    'images-1721340997023-590444033.jpg'
                ],
            }).save();
        }
        console.log('Materials seeded successfully');
        return obj;
    } catch (error) {
         
        console.error('Error seeding materials:', error);
    }
};


module.exports={Material,MaterialSeeder}