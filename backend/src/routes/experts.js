const express = require('express');
const router = express.Router();

const {
  getExperts,
  getExpertById,
  createExpert,
  updateExpert,
  deleteExpert
} = require('../controllers/expertController');

const { protect, admin } = require('../middleware/auth/authMiddleware');

router.get('/', getExperts);
router.get('/:id', getExpertById);

router.post('/', protect, admin, createExpert);
router.put('/:id', protect, admin, updateExpert);
router.delete('/:id', protect, admin, deleteExpert);

module.exports = router;