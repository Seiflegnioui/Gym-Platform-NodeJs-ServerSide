const Joi = require("joi");
const { default: mongoose } = require("mongoose");

const SupSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        minLength: 3,
        maxLength: 200
    },
    description: {
        type: String,
        required: true,
       
    },
    qty: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    sup_category: {
        type: String,
        required: true,
        enum: ['Creatine', 'Protein Way', 'Weight Gainer', 'Amino Acid']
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
});

const Supplements = mongoose.model('Supplement', SupSchema);


const SeederSup=async()=>{
    try {
        for(let i=0;i<4;i++){
            const obj = await new Supplements({
                name:`Supplement ${i}`,
                description:`The statemanager is a utility class that wraps around the base Select and each Select variant to expose inputValue and value as controllable props. For more detailed information on these props and their 
                usage please see the controlled props section The statemanager is a utility class that wraps around The statemanager is a utility class that wraps aroundThe statemanager is a utility class that wraps around of the advanced page. ${i}`,
                price:99,
                discount:99,
                g_rating:99,
                qty:99,
                sup_category:'Creatine',
                image:'image-1719676678105-333099376.jpg',
                images:['images-1721340997023-590444033.jpg','images-1721340997023-590444033.jpg',"images-1721340997023-590444033.jpg"],
            }).save()
            console.log(i);
            return obj;
        }
    } catch (error) {
        
    }
}

const validateSupplement = (sup) => {
    const schema = Joi.object({
        name: Joi.string().min(3).max(200).required(),
        description: Joi.string().required(),
        qty: Joi.number().required(),
        price: Joi.number().required(),
        sup_category: Joi.string().valid('Creatine', 'Protein Way', 'Weight Gainer', 'Amino Acid').required(),
        images: Joi.array().items(Joi.object()).min(4).max(4).required(),
        discount: Joi.number().required(),
    });
    return schema.validate(sup);
};





module.exports = { Supplements, validateSupplement,SeederSup };
