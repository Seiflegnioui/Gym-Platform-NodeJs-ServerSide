const { admin } = require('../../middlewares/AdminMiddleware');
const jwt = require('jsonwebtoken');
const { parsed } = require('dotenv').config();
const CustumLogger = require('../../logs/CustumLogger')

jest.mock('../../logs/CustumLogger')
describe('middlewares', () => {
    it('is the admin', () => {
        const req = {
            headers: {
                authorization: 'TOKEN_FOR_ADMINS'
            }
        };
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        const next = jest.fn();

        jwt.verify = jest.fn().mockReturnValue({ _id: "66", isAdmin: true });

        admin(req, res, next);
        
        expect(jwt.verify).toHaveBeenCalledWith(req.headers.authorization, parsed.JWT_SECRET_KEY);
       
        expect(next).toHaveBeenCalledTimes(1);
    });

    it('is not the admin',()=>{
        const req = {
            headers: {
                authorization: 'TOKEN_FOR_NORMAL_USERS'
            }
        };
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        const next = jest.fn();

        jwt.verify = jest.fn().mockReturnValue({ _id: "66", isAdmin: false });

        admin(req,res,next)
        expect(res.status).toHaveBeenCalledWith(403)
        expect(res.json).toHaveBeenCalledWith({error:'You are not authorized to perform this action'})
        expect(jwt.verify).toHaveBeenCalledWith(req.headers.authorization,parsed.JWT_SECRET_KEY)
    })

    it('doesnt send a token',()=>{
        const req = {
            headers: {}
        };
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        const next = jest.fn();

        admin(req,res,next)
        expect(res.status).toHaveBeenCalledWith(401)
        expect(res.json).toHaveBeenCalledWith({ error: 'Unauthorized: Missing authorization header' })
    })

    it('sends fake token', () => {
        const req = {
            headers: {
                authorization: 'FAKE_TOKEN'
            }
        };
        const res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn(),
        };
        const next = jest.fn();

        jwt.verify = jest.fn(() => {
            throw new Error('Invalid token');
        });

        admin(req, res, next);

        expect(jwt.verify).toHaveBeenCalledWith(req.headers.authorization, parsed.JWT_SECRET_KEY);
        expect(res.status).toHaveBeenCalledWith(500); 
        expect(res.json).toHaveBeenCalledWith({ error: 'An internal server error occurred' });
        expect(next).not.toHaveBeenCalled(); 

        expect(CustumLogger).toHaveBeenCalledWith('admin middleware', 'adminMiddleware.js', expect.any(Error), expect.any(Date));
    });
});
