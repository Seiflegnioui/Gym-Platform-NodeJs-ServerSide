const { MaterialIndex, MaterialPost, MaterialEdit, MaterialPut, MaterialDelete,MatRecommandations } = require('../Controllers/MaterialController');

const router = require('express').Router();
const multer = require('multer');
const { admin } = require('../middlewares/AdminMiddleware');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/Materials');
    },
    filename: function (req, file, cb) {
        const originalName = file.originalname;
        const extension = originalName.split('.').pop();
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `${file.fieldname}-${uniqueSuffix}.${extension}`);
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
        cb(null, true);
    } else {
        cb(new Error('File type not supported. Only JPEG and PNG files are allowed.'), false);
    }
};

const upload = multer({ 
    storage: storage,
    fileFilter: fileFilter
});

router.get('/',MaterialIndex)
router.get('/recommandations/:category',MatRecommandations)
router.post('/', [admin,upload.array('images')],MaterialPost)
router.get('/:id', MaterialEdit)
router.put('/:id', [admin,upload.array('images')],MaterialPut)
router.delete('/:id',admin, MaterialDelete)

module.exports.MaterialRouter=router



