const { getMyNotifications,Markseen } = require('../Controllers/NotificationController');

const router = require('express').Router();

router.get('/',getMyNotifications)
router.put('/:id',Markseen)

module.exports.NotificationRouter=router



