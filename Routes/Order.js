const router = require('express').Router();
const { OrderPost,OrderIndex,OrderApproved,myOrders } = require('../Controllers/OrderController');
const { admin } = require('../middlewares/AdminMiddleware');
const {userole}  = require('../middlewares/UserMiddleware');


router.post('/',userole,OrderPost)
router.get('/',admin,OrderIndex)
router.get('/mine',userole,myOrders)
router.put('/:id',admin,OrderApproved)

module.exports.OrderRouter=router



