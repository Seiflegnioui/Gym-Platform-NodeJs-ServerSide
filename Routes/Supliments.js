const { Supindex, Supadd, Supedit, Supupdate, Supdelete,SupRecommandations } = require('../Controllers/SupController')
const multer = require('multer');
const { admin } = require('../middlewares/AdminMiddleware');
const router = require('express').Router()

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/Supplements');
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
    // fileFilter: fileFilter
});

router.get('/',Supindex)

router.post('/',
   [ admin,
    upload.array('images'),
    Supadd]
)

router.get('/edit/:id',Supedit)
router.get('/recommandations/:category',SupRecommandations)
router.put('/:id', [admin, upload.array('images'), Supupdate])
router.delete('/:id',[admin,Supdelete])

module.exports.SupRouter=router