const express = require('express');
const { body } = require('express-validator');
const {
  createComplaint,
  getComplaints,
  getComplaintById,
  updateComplaintStatus,
  updateComplaintRemarks,
  deleteComplaint,
} = require('../controllers/complaintController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');
const validateRequest = require('../middleware/validateMiddleware');
const { CATEGORIES, PRIORITIES, STATUSES } = require('../models/Complaint');

const router = express.Router();

// All complaint routes require authentication
router.use(protect);

router.post(
  '/',
  authorizeRoles('student'),
  [
    body('title')
      .trim()
      .isLength({ min: 5, max: 150 })
      .withMessage('Title must be between 5 and 150 characters.'),
    body('category').isIn(CATEGORIES).withMessage('Please select a valid category.'),
    body('priority')
      .optional()
      .isIn(PRIORITIES)
      .withMessage('Please select a valid priority.'),
    body('description')
      .trim()
      .isLength({ min: 15, max: 2000 })
      .withMessage('Description must be at least 15 characters.'),
  ],
  validateRequest,
  createComplaint
);

router.get('/', getComplaints);
router.get('/:id', getComplaintById);

router.patch(
  '/:id/status',
  authorizeRoles('admin'),
  [
    body('status').isIn(STATUSES).withMessage('Invalid complaint status.'),
    body('priority')
      .optional()
      .isIn(PRIORITIES)
      .withMessage('Invalid priority level.'),
  ],
  validateRequest,
  updateComplaintStatus
);

router.patch(
  '/:id/remarks',
  authorizeRoles('admin'),
  [body('adminRemarks').isString().withMessage('Remarks must be text.')],
  validateRequest,
  updateComplaintRemarks
);

router.delete('/:id', authorizeRoles('admin'), deleteComplaint);

module.exports = router;
