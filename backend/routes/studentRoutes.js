const express = require('express');
const router = express.Router();
const {
    getDashboard,
    getProfile,
    updateProfile,
    getStudentCourses,
    getCourseTerms,
    getAssessments,
    submitQuiz,
    submitProject,
    getCourseProgress,
    submitPayment,
    getPayments,
    getCertificate,
    submitTest,
    getStudentProfileById,
    updateStudentProfileById,
    getStudentProfileFull,
    getCoursePaymentStatus
} = require('../controllers/studentController');
const { protect } = require('../middleware/authMiddleware');

router.use(protect); // All student routes are protected

router.get('/dashboard', getDashboard);
router.get('/profile', getProfile);
router.get('/profile/full', getStudentProfileFull);
router.put('/profile', updateProfile);
router.get('/courses', getStudentCourses);
router.get('/courses/:courseId/terms', getCourseTerms);
router.get('/courses/:courseId/payment-status', getCoursePaymentStatus);
router.get('/assessments/:termId', getAssessments);
router.post('/quiz/submit', submitQuiz);
router.post('/test/submit', submitTest);
router.post('/project/submit', submitProject);
router.get('/progress/:courseId', getCourseProgress);
router.post('/payment', submitPayment);
router.get('/payments', getPayments);
router.get('/certificate/:courseId', getCertificate);

// Profile by ID routes (aliased as /api/students/:id/profile)
router.get('/:id/profile', getStudentProfileById);
router.put('/:id/profile', updateStudentProfileById);

module.exports = router;
