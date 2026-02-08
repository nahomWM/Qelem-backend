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
    getPendingUsers,
    approveUser,
    rejectUser,
    getAllPayments,
    approvePayment,
    rejectPayment,
    addAdminTerm,
    getCourseRevisions,
    approveCourseRevision,
    getAllUsers,
    updateUserStatus,
    getCourseApprovals,
    getNotifications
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
router.get('/users', getAllUsers);
router.get('/pending-users', getPendingUsers);
router.put('/users/:id/approve', approveUser);
router.put('/users/:id/reject', rejectUser);
router.get('/users/role/:role', getUsersByRole);
router.put('/users/:id/role', updateUserRole);
router.put('/users/:id/status', updateUserStatus);
router.delete('/users/:id', deleteUser);

// Payment management routes
router.get('/payments', getAllPayments);
router.put('/payments/:id/approve', approvePayment);
router.put('/payments/:id/reject', rejectPayment);

// Course management routes
router.get('/courses', getAdminCourses);
router.post('/courses', createAdminCourse);
router.put('/courses/:id/status', updateCourseStatus);
router.put('/courses/:id', updateAdminCourse);
router.delete('/courses/:id', deleteAdminCourse);
router.post('/terms', addAdminTerm);
router.get('/course-approvals', getCourseApprovals);
router.get('/course-revisions', getCourseRevisions);
router.put('/course-revisions/:id/approve', approveCourseRevision);

module.exports = router;
