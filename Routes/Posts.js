const { getAllPosts, addNewPost, updatePost, deletePost,getMyposts,getInfinityPosts,getOnePost,LikePost,UnlikePost,getPostComments } = require('../Controllers/PostsController');
const multer = require('multer');
const coach = require('../middlewares/CoachMiddleware');
const { admin } = require('../middlewares/AdminMiddleware');
const auth = require('../middlewares/AuthMiddleware');
const router = require('express').Router();

// Configure multer storage
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, './public/posts');
    },
    filename: function (req, file, cb) {
        const originalName = file.originalname;
        const extension = originalName.split('.').pop();
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, `${file.fieldname}-${uniqueSuffix}.${extension}`);
    }
});

const fileFilter = (req, file, cb) => {
    if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png' || file.mimetype === 'video/mp4') {
        cb(null, true);
    } else {
        cb(new Error('File type not supported. Only JPEG, PNG, and MP4 files are allowed.'), false);
    }
};

const upload = multer({
    storage: storage,
    fileFilter: fileFilter
});

// Define routes
router.post('/new',
    [coach,
        upload.array('documents'),
        ],addNewPost
);
router.get('/', getAllPosts);
router.get('/pagination', getInfinityPosts);
router.get('/mine', coach, getMyposts);
router.get('/:id', getOnePost);

router.put('/like/:id', auth,LikePost);
router.put('/unlike/:id', auth,UnlikePost);

// router.get('/edit/:id', editPost);
router.put('/:id', [admin, upload.array('documents'), updatePost]);
router.delete('/:id', [admin, deletePost]);

module.exports.PostRouter = router;
