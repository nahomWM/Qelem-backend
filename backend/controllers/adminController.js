const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Payment = require('../models/Payment');

// @desc    Get admin dashboard statistics
// @route   GET /api/admin/dashboard/stats
// @access  Private/Admin
const getDashboardStats = asyncHandler(async (req, res) => {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalInstructors = await User.countDocuments({ role: 'instructor' });
    const totalCourses = await Course.countDocuments();

    // Calculate monthly revenue (current month)
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    const monthlyPayments = await Payment.aggregate([
        {
            $match: {
                status: 'paid',
                createdAt: { $gte: startOfMonth, $lte: endOfMonth }
            }
        },
        {
            $group: {
                _id: null,
                total: { $sum: '$amount' }
            }
        }
    ]);

    const monthlyRevenue = monthlyPayments.length > 0 ? monthlyPayments[0].total : 0;

    res.json({
        totalStudents,
        totalInstructors,
        totalCourses,
        monthlyRevenue
    });
});

// @desc    Get recent enrollments
// @route   GET /api/admin/enrollments/recent
// @access  Private/Admin
const getRecentEnrollments = asyncHandler(async (req, res) => {
    const limit = parseInt(req.query.limit) || 10;

    const enrollments = await Enrollment.find({})
        .populate('user', 'username firstName lastName email')
        .populate('course', 'title slug')
        .sort({ createdAt: -1 })
        .limit(limit);

    res.json(enrollments);
});

// @desc    Get recent payments
// @route   GET /api/admin/payments/recent
// @access  Private/Admin
const getRecentPayments = asyncHandler(async (req, res) => {
    const limit = parseInt(req.query.limit) || 10;

    const payments = await Payment.find({})
        .populate('user', 'username firstName lastName email')
        .populate('course', 'title')
        .sort({ createdAt: -1 })
        .limit(limit);

    res.json(payments);
});

// @desc    Get user statistics by role
// @route   GET /api/admin/users/stats
// @access  Private/Admin
const getUserStats = asyncHandler(async (req, res) => {
    const stats = await User.aggregate([
        {
            $group: {
                _id: '$role',
                count: { $sum: 1 }
            }
        }
    ]);

    const formattedStats = {
        student: 0,
        instructor: 0,
        admin: 0
    };

    stats.forEach(stat => {
        formattedStats[stat._id] = stat.count;
    });

    res.json(formattedStats);
});

// @desc    Update user role
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const updateUserRole = asyncHandler(async (req, res) => {
    const { role } = req.body;

    if (!['student', 'instructor', 'admin'].includes(role)) {
        res.status(400);
        throw new Error('Invalid role');
    }

    const user = await User.findById(req.params.id);

    if (user) {
        user.role = role;
        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            username: updatedUser.username,
            email: updatedUser.email,
            role: updatedUser.role,
            firstName: updatedUser.firstName,
            lastName: updatedUser.lastName
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Delete user
// @route   DELETE /api/admin/users/:id
// @access  Private/Admin
const deleteUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);

    if (user) {
        // Don't allow deleting yourself
        if (user._id.toString() === req.user._id.toString()) {
            res.status(400);
            throw new Error('Cannot delete your own account');
        }

        await user.deleteOne();
        res.json({ message: 'User removed successfully' });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Update course status (approve/reject)
// @route   PUT /api/admin/courses/:id/status
// @access  Private/Admin
const updateCourseStatus = asyncHandler(async (req, res) => {
    const { status, rejectionReason } = req.body;

    if (!['pending', 'approved', 'rejected'].includes(status)) {
        res.status(400);
        throw new Error('Invalid status');
    }

    const course = await Course.findById(req.params.id);

    if (course) {
        course.status = status;

        if (status === 'rejected' && rejectionReason) {
            course.rejectionReason = rejectionReason;
        }

        if (status === 'approved') {
            course.publishedAt = new Date();
            course.rejectionReason = undefined;
        }

        const updatedCourse = await course.save();
        await updatedCourse.populate('instructor', 'username firstName lastName email');

        res.json(updatedCourse);
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Get payment statistics
// @route   GET /api/admin/payments/stats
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

// @desc    Get users by role
// @route   GET /api/admin/users/role/:role
// @access  Private/Admin
const getUsersByRole = asyncHandler(async (req, res) => {
    const { role } = req.params;
    if (!['student', 'instructor', 'admin'].includes(role)) {
        res.status(400);
        throw new Error('Invalid role');
    }

    const users = await User.find({ role });
    res.json(users);
});

module.exports = {
    getDashboardStats,
    getRecentEnrollments,
    getRecentPayments,
    getUserStats,
    updateUserRole,
    deleteUser,
    updateCourseStatus,
    getPaymentStats,
    getUsersByRole
};
