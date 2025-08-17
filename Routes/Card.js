const router = require('express').Router();
const { CardPost,CardIndex ,CardCancel} = require('../Controllers/CardController');
const {userole}  = require('../middlewares/UserMiddleware');


router.post('/',userole,CardPost)
router.get('/',userole,CardIndex)
router.put('/:id',userole,CardCancel)

module.exports.CardRouter=router



