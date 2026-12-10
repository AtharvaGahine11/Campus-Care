const express = require('express');
const { getStudentDashboard, getAdminDashboard } = require('../controllers/dashboardController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.get('/student', authorizeRoles('student'), getStudentDashboard);
router.get('/admin', authorizeRoles('admin'), getAdminDashboard);

module.exports = router;
