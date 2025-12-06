const asyncHandler = require('express-async-handler');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Payment = require('../models/Payment');

// @desc    Get instructor dashboard statistics
// @route   GET /api/instructor/dashboard/stats
// @access  Private/Instructor
const getDashboardStats = asyncHandler(async (req, res) => {
    const instructorId = req.user._id;

    // Get total courses created by instructor
    const totalCourses = await Course.countDocuments({ instructor: instructorId });

    // Get instructor's courses
    const instructorCourses = await Course.find({ instructor: instructorId }).select('_id');
    const courseIds = instructorCourses.map(course => course._id);

    // Get total students enrolled in instructor's courses
    const totalStudents = await Enrollment.distinct('user', { course: { $in: courseIds } });

    // Calculate total revenue from instructor's courses
    const revenueData = await Payment.aggregate([
        {
            $match: {
                course: { $in: courseIds },
                status: 'paid'
            }
        },
        {
            $group: {
                _id: null,
                total: { $sum: '$amount' }
            }
        }
    ]);

    const totalRevenue = revenueData.length > 0 ? revenueData[0].total : 0;

    // Get course statistics
    const courseStats = await Course.aggregate([
        {
            $match: { instructor: instructorId }
        },
        {
            $group: {
                _id: '$status',
                count: { $sum: 1 }
            }
        }
    ]);

    const statusCounts = {
        draft: 0,
        pending: 0,
        approved: 0,
        rejected: 0
    };

    courseStats.forEach(stat => {
        statusCounts[stat._id] = stat.count;
    });

    res.json({
        totalCourses,
        totalStudents: totalStudents.length,
        totalRevenue,
        coursesByStatus: statusCounts
    });
});

// @desc    Get all students enrolled in instructor's courses
// @route   GET /api/instructor/students
// @access  Private/Instructor
const getMyStudents = asyncHandler(async (req, res) => {
    const instructorId = req.user._id;

    // Get instructor's courses
    const instructorCourses = await Course.find({ instructor: instructorId }).select('_id title');
    const courseIds = instructorCourses.map(course => course._id);

    // Get enrollments for these courses
    const enrollments = await Enrollment.find({ course: { $in: courseIds } })
        .populate('user', 'username firstName lastName email phoneNumber')
        .populate('course', 'title slug')
        .sort({ createdAt: -1 });

    res.json(enrollments);
});

// @desc    Get students for a specific course
// @route   GET /api/instructor/courses/:id/students
// @access  Private/Instructor
const getCourseStudents = asyncHandler(async (req, res) => {
    const courseId = req.params.id;
    const instructorId = req.user._id;

    // Verify the course belongs to this instructor
    const course = await Course.findById(courseId);

    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }

    if (course.instructor.toString() !== instructorId.toString()) {
        res.status(403);
        throw new Error('Not authorized to view students for this course');
    }

    const enrollments = await Enrollment.find({ course: courseId })
        .populate('user', 'username firstName lastName email phoneNumber educationLevel')
        .sort({ createdAt: -1 });

    res.json(enrollments);
});

// @desc    Get course analytics
// @route   GET /api/instructor/courses/:id/analytics
// @access  Private/Instructor
const getCourseAnalytics = asyncHandler(async (req, res) => {
    const courseId = req.params.id;
    const instructorId = req.user._id;

    // Verify the course belongs to this instructor
    const course = await Course.findById(courseId);

    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }

    if (course.instructor.toString() !== instructorId.toString()) {
        res.status(403);
        throw new Error('Not authorized to view analytics for this course');
    }

    // Get total enrollments
    const totalEnrollments = await Enrollment.countDocuments({ course: courseId });

    // Get completion statistics
    const enrollments = await Enrollment.find({ course: courseId });

    let totalProgress = 0;
    let completedStudents = 0;

    enrollments.forEach(enrollment => {
        const totalTopics = course.terms.reduce((sum, term) => sum + term.topics.length, 0);
        const completedTopics = enrollment.progress.completedTopics.length;
        const progress = totalTopics > 0 ? (completedTopics / totalTopics) * 100 : 0;

        totalProgress += progress;
        if (progress === 100) completedStudents++;
    });

    const averageProgress = totalEnrollments > 0 ? totalProgress / totalEnrollments : 0;

    // Get revenue from this course
    const revenueData = await Payment.aggregate([
        {
            $match: {
                course: courseId,
                status: 'paid'
            }
        },
        {
            $group: {
                _id: null,
                total: { $sum: '$amount' }
            }
        }
    ]);

    const revenue = revenueData.length > 0 ? revenueData[0].total : 0;

    // Get enrollment trend (last 6 months)
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);

    const enrollmentTrend = await Enrollment.aggregate([
        {
            $match: {
                course: courseId,
                createdAt: { $gte: sixMonthsAgo }
            }
        },
        {
            $group: {
                _id: {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' }
                },
                count: { $sum: 1 }
            }
        },
        {
            $sort: { '_id.year': 1, '_id.month': 1 }
        }
    ]);

    res.json({
        totalEnrollments,
        completedStudents,
        averageProgress: Math.round(averageProgress),
        revenue,
        enrollmentTrend
    });
});

// @desc    Get recent enrollments for instructor's courses
// @route   GET /api/instructor/enrollments/recent
// @access  Private/Instructor
const getRecentEnrollments = asyncHandler(async (req, res) => {
    const instructorId = req.user._id;
    const limit = parseInt(req.query.limit) || 10;

    // Get instructor's courses
    const instructorCourses = await Course.find({ instructor: instructorId }).select('_id');
    const courseIds = instructorCourses.map(course => course._id);

    const enrollments = await Enrollment.find({ course: { $in: courseIds } })
        .populate('user', 'username firstName lastName')
        .populate('course', 'title')
        .sort({ createdAt: -1 })
        .limit(limit);

    res.json(enrollments);
});

module.exports = {
    getDashboardStats,
    getMyStudents,
    getCourseStudents,
    getCourseAnalytics,
    getRecentEnrollments
};
