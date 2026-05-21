const express = require('express');
const router = express.Router();
const { 
  generateAnonymousToken, 
  getUserProfile, 
  updateUserProfile 
} = require('../controllers/authController');
const { protect } = require('../middleware/auth/authMiddleware');

router.post('/anonymous', generateAnonymousToken);

router.get('/profile', protect, getUserProfile);
router.put('/profile', protect, updateUserProfile);

module.exports = router;