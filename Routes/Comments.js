const { getPostComments,addNewComments} = require('../Controllers/CommentsController');
const auth = require('../middlewares/AuthMiddleware');

const router = require('express').Router();

router.get('/:id',getPostComments)
router.post('/:id',auth,addNewComments)

module.exports.CommentsRouter=router



