const asyncHandler = require('express-async-handler');
const Payment = require('../models/Payment');

// @desc    Create new payment
// @route   POST /api/payments
// @access  Private
const createPayment = asyncHandler(async (req, res) => {
    const { courseId, amount, method, receiptImage, monthPaidFor } = req.body;

    const payment = new Payment({
        user: req.user._id,
        course: courseId,
        amount,
        method,
        receiptImage,
        monthPaidFor,
        status: method === 'chapa' ? 'paid' : 'pending', // Auto-approve chapa for now, bank needs manual verify
    });

    const createdPayment = await payment.save();
    res.status(201).json(createdPayment);
});

// @desc    Get all payments (Month, Due Date, Amount, Status, Method, Receipt, plus user/course for admin table)
// @route   GET /api/payments
// @access  Private/Admin
const getPayments = asyncHandler(async (req, res) => {
    const payments = await Payment.find({})
        .populate('user', 'username firstName lastName email phoneNumber')
        .populate('course', 'title')
        .sort({ createdAt: -1 });
    res.json(payments);
});

// @desc    Verify payment (Admin) – approve
// @route   PUT /api/payments/:id/verify
// @access  Private/Admin
const verifyPayment = asyncHandler(async (req, res) => {
    const payment = await Payment.findById(req.params.id);

    if (payment) {
        payment.status = 'paid';
        payment.verifiedBy = req.user._id;
        payment.verifiedAt = new Date();

        if (req.body.notes) {
            payment.notes = req.body.notes;
        }

        const updatedPayment = await payment.save();
        await updatedPayment.populate('user', 'username email firstName lastName');
        await updatedPayment.populate('course', 'title');
        await updatedPayment.populate('verifiedBy', 'username');

        res.json(updatedPayment);
    } else {
        res.status(404);
        throw new Error('Payment not found');
    }
});

// @desc    Reject payment (Admin)
// @route   PUT /api/payments/:id/reject
// @access  Private/Admin
const rejectPayment = asyncHandler(async (req, res) => {
    const payment = await Payment.findById(req.params.id);

    if (payment) {
        payment.status = 'rejected';
        payment.verifiedBy = req.user._id;
        payment.verifiedAt = new Date();
        if (req.body.notes) payment.notes = req.body.notes;

        const updatedPayment = await payment.save();
        await updatedPayment.populate('user', 'username email firstName lastName');
        await updatedPayment.populate('course', 'title');
        await updatedPayment.populate('verifiedBy', 'username');
        res.json(updatedPayment);
    } else {
        res.status(404);
        throw new Error('Payment not found');
    }
});

// @desc    Get payment statistics
// @route   GET /api/payments/stats
// @access  Private/Admin
const getPaymentStats = asyncHandler(async (req, res) => {
    const totalRevenue = await Payment.aggregate([
        {
            $match: { status: 'paid' }
        },
        {
            $group: {
                _id: null,
                total: { $sum: '$amount' }
            }
        }
    ]);

    const pendingPayments = await Payment.countDocuments({ status: 'pending' });
    const paidPayments = await Payment.countDocuments({ status: 'paid' });
    const failedPayments = await Payment.countDocuments({ status: 'failed' });

    res.json({
        totalRevenue: totalRevenue.length > 0 ? totalRevenue[0].total : 0,
        pendingPayments,
        paidPayments,
        failedPayments
    });
});

// @desc    Get payments for a specific user
// @route   GET /api/payments/user/:userId
// @access  Private/Admin
const getUserPayments = asyncHandler(async (req, res) => {
    const payments = await Payment.find({ user: req.params.userId })
        .populate('course', 'title')
        .sort({ createdAt: -1 });

    res.json(payments);
});

// @desc    Get payments for a specific course
// @route   GET /api/payments/course/:courseId
// @access  Private/Instructor/Admin
const getCoursePayments = asyncHandler(async (req, res) => {
    const payments = await Payment.find({ course: req.params.courseId })
        .populate('user', 'username firstName lastName email')
        .sort({ createdAt: -1 });

    res.json(payments);
});

module.exports = {
    createPayment,
    getPayments,
    verifyPayment,
    rejectPayment,
    getPaymentStats,
    getUserPayments,
    getCoursePayments,
};
