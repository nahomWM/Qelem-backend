const express = require('express');
const router = express.Router();
const {
    getDashboardStats,
    getRecentEnrollments,
    getRecentPayments,
    getUserStats,
    getUsersByRole,
    updateUserRole,
    deleteUser,
    updateCourseStatus,
    getPaymentStats,
    getAdminCourses,
    createAdminCourse,
    updateAdminCourse,
    deleteAdminCourse,
} = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

// All routes require admin authentication
router.use(protect);
router.use(admin);

// Dashboard routes
router.get('/dashboard/stats', getDashboardStats);
router.get('/enrollments/recent', getRecentEnrollments);
router.get('/payments/recent', getRecentPayments);
router.get('/users/stats', getUserStats);
router.get('/payments/stats', getPaymentStats);

// User management routes
router.get('/users/role/:role', getUsersByRole);
router.put('/users/:id/role', updateUserRole);
router.delete('/users/:id', deleteUser);

// Course management routes
router.get('/courses', getAdminCourses);
router.post('/courses', createAdminCourse);
router.put('/courses/:id/status', updateCourseStatus);
router.put('/courses/:id', updateAdminCourse);
router.delete('/courses/:id', deleteAdminCourse);

module.exports = router;
