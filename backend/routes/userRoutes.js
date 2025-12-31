const express = require('express');
const router = express.Router();
const { registerUser, authUser, getProfile, updateUserProfile } = require('../controllers/userController');
const { protect } = require('../middleware/auth');

router.post('/register', registerUser);
router.post('/login', authUser);
router.get('/profile', protect, getProfile);
router.put('/profile', protect, updateUserProfile);


module.exports = router;
