const { Supindex, Supadd } = require("../../Controllers/SupController");
const { Supplements, validateSupplement } = require("../../Models/Suplements");

//this gets all the module functions and classes exported but without implementation
jest.mock("../../Models/Suplements")

describe('supplements', () => {
    it('gets the supplements and the pagination', async () => {
        const req = { params: { page: '2' } }; // page is '2', not '200', based on the logic
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };

        Supplements.countDocuments = jest.fn().mockResolvedValue(400);
        Supplements.aggregate = jest.fn().mockResolvedValue([]);

        await Supindex(req, res);

        expect(Supplements.countDocuments).toHaveBeenCalledTimes(1);
        expect(Supplements.aggregate).toHaveBeenCalledWith([
            { $skip: 10 },
            { $limit: 10 }
        ]);
        expect(res.status).toHaveBeenCalledWith(200);
        expect(res.json).toHaveBeenCalledWith({ supplements: [], count: 400 });
    });
    it('add the supplements',async()=>{
        const req = {
            body: {
                name: 'seif',
                description: 'Some description',
                price: 100,
                discount: 10,
                sup_category: 'category',
                qty: 5
            },
            files: [
                { filename: 'image1.jpg' },
                { filename: 'image2.jpg' },
                { filename: 'image3.jpg' },
                { filename: 'image4.jpg' }
            ]
        };
        const res = {
            // n many Node.js HTTP frameworks, the status method returns the res object itself, allowing you to chain other
            //  methods like json or send.
            //  For example, res.status(200).json({ success: true }) sets the status code and sends a JSON response in one line.
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
            send: jest.fn()
        };
        
        validateSupplement.mockResolvedValue({error:null})

        const savedSupplement = { id: 1, name: 'seif', g_rating: 50 };

        Supplements.prototype.save = jest.fn().mockResolvedValue(savedSupplement)
        

        await Supadd(req,res)
        expect(validateSupplement).toHaveBeenCalledWith({ ...req.body, images: req.files });
        expect(Supplements.prototype.save).toHaveBeenCalledTimes(1)
        expect(res.status).toHaveBeenCalledWith(200)
        expect(res.json).toHaveBeenCalledWith(savedSupplement)
        


    })
});

