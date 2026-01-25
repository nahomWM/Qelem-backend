const express = require('express');
const router = express.Router();
const {
    createPayment,
    getPayments,
    verifyPayment,
    rejectPayment,
    getPaymentStats,
    getUserPayments,
    getCoursePayments,
} = require('../controllers/paymentController');
const { protect, admin, instructor } = require('../middleware/authMiddleware');

router.route('/').post(protect, createPayment).get(protect, admin, getPayments);
router.route('/stats').get(protect, admin, getPaymentStats);
router.route('/user/:userId').get(protect, admin, getUserPayments);
router.route('/course/:courseId').get(protect, getCoursePayments); // Instructor or admin can access
router.route('/:id/verify').put(protect, admin, verifyPayment);
router.route('/:id/reject').put(protect, admin, rejectPayment);

module.exports = router;
