const { signup, login, confirm, verifyCode, user ,SendContactEmail} = require('../Controllers/AuthController');
const router = require('express').Router();
const multer = require('multer');
const guest = require('../middlewares/GuestMiddleware');
const  auth  = require('../middlewares/AuthMiddleware');

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/profiles');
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

router.post('/register', [upload.single('image'),guest], signup);
router.post('/contact', guest, SendContactEmail);
router.post('/login',guest, login); 
router.post('/confirmation/:id',guest, confirm);
router.post('/verifyCode', guest,verifyCode);
router.get('/', auth ,user);

module.exports.UserRouter = router;
