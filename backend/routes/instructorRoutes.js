const express = require('express');
const router = express.Router();
const {
    getDashboardStats,
    getMyStudents,
    getCourseStudents,
    getCourseAnalytics,
    getRecentEnrollments
} = require('../controllers/instructorController');
const { protect, instructor } = require('../middleware/authMiddleware');

// All routes require instructor authentication
router.use(protect);
router.use(instructor);

// Dashboard routes
router.get('/dashboard/stats', getDashboardStats);
router.get('/enrollments/recent', getRecentEnrollments);

// Student management routes
router.get('/students', getMyStudents);
router.get('/courses/:id/students', getCourseStudents);

// Analytics routes
router.get('/courses/:id/analytics', getCourseAnalytics);

module.exports = router;
