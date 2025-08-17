const express = require('express');
const router = express.Router();
const multer = require('multer');
const guest = require('../middlewares/GuestMiddleware');
const { RequestCoach,CoachLogin,GetAll,getOneCoach,sendSmsAndEmail,RejectCoach,GenerateAccount,currentCoach} = require('../Controllers/CoachController');
const { admin } = require('../middlewares/AdminMiddleware');
const  coach  = require('../middlewares/CoachMiddleware');


const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/coachs');
    },
    filename: function (req, file, cb) {
        const originalName = file.originalname;
        const extension = originalName.split('.').pop();
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `${file.fieldname}-${uniqueSuffix}.${extension}`);
    }
});

const fileFilter = (req, file, cb) => {
    if (file.fieldname === 'image' && (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png')) {
        cb(null, true);
    } else if (file.fieldname === 'certificates' && file.mimetype === 'application/pdf') {
        cb(null, true);
    } else {
        cb(new Error('Invalid file type. Only JPEG, PNG, and PDF files are allowed.'), false);
    }
};

const upload = multer({ 
    storage: storage,
    // fileFilter: fileFilter
});

router.post('/request', [
    upload.fields([
      { name: 'image', maxCount: 1 }, 
      { name: 'certificates', maxCount: 1 }
    ]),
    guest
  ], RequestCoach);
router.get('/all', admin, GetAll);
router.get('/:id', admin, getOneCoach);
router.post('/send/smsemail/:id', admin, sendSmsAndEmail);
router.delete('/reject/:id', admin, RejectCoach);
router.put('/generate/:id', admin, GenerateAccount);
router.get('/',coach,currentCoach)
router.post('/login',guest,CoachLogin)

// For debugging
module.exports = { CoachRouter: router };
