const { MaterialCatIndex, MaterialCatPost, MaterialCatEdit, MaterialCatPut, MaterialCatDelete } = require('../Controllers/MaterialCategoryController');
const { admin } = require('../middlewares/AdminMiddleware');

const router = require('express').Router();

router.get('/',MaterialCatIndex)
router.post('/',admin, MaterialCatPost)
router.get('/:id', MaterialCatEdit)
router.put('/:id',admin, MaterialCatPut)
router.delete('/:id',admin, MaterialCatDelete)

module.exports.MaterialCatRouter=router



