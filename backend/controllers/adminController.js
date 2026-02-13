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

// @desc    Get recent enrollments (students that enrolled in the last N days, default 10)
// @route   GET /api/admin/enrollments/recent?days=10&limit=10
// @access  Private/Admin
const getRecentEnrollments = asyncHandler(async (req, res) => {
    const days = parseInt(req.query.days) || 10;
    const limit = parseInt(req.query.limit) || 10;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    startDate.setHours(0, 0, 0, 0);

    const enrollments = await Enrollment.find({ createdAt: { $gte: startDate } })
        .populate('user', 'username firstName lastName email phoneNumber')
        .populate('course', 'title slug')
        .sort({ createdAt: -1 })
        .limit(limit);

    res.json(enrollments);
});

// @desc    Get recent payments (payments in the last N days, default 10)
// @route   GET /api/admin/payments/recent?days=10&limit=10
// @access  Private/Admin
const getRecentPayments = asyncHandler(async (req, res) => {
    const days = parseInt(req.query.days) || 10;
    const limit = parseInt(req.query.limit) || 10;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);
    startDate.setHours(0, 0, 0, 0);

    const payments = await Payment.find({ createdAt: { $gte: startDate } })
        .populate('user', 'username firstName lastName email phoneNumber')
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

// @desc    Get users by role (name, email, phone, joined date)
// @route   GET /api/admin/users/role/:role
// @access  Private/Admin
const getUsersByRole = asyncHandler(async (req, res) => {
    const { role } = req.params;
    if (!['student', 'instructor', 'admin'].includes(role)) {
        res.status(400);
        throw new Error('Invalid role');
    }

    const users = await User.find({ role }).select(
        'firstName lastName email phoneNumber createdAt'
    ).sort({ createdAt: -1 });
    res.json(users);
});

// ---------- Admin Course CRUD (title, duration, courseType, image, description, certification) ----------

// @desc    Get all courses for admin (including all statuses)
// @route   GET /api/admin/courses
// @access  Private/Admin
const getAdminCourses = asyncHandler(async (req, res) => {
    const courses = await Course.find({})
        .populate('instructor', 'firstName lastName email username')
        .sort({ createdAt: -1 });

    // Ensure image and description are returned as requested
    res.json(courses.map(course => {
        const imagePath = course.image ? (course.image.startsWith('http') ? course.image : `${req.protocol}://${req.get('host')}${course.image.startsWith('/') ? '' : '/'}${course.image}`) : '';
        return {
            ...course._doc,
            id: course._id,
            description: course.shortDescription || course.description,
            image: imagePath
        };
    }));
});

// @desc    Create course (Admin)
// @route   POST /api/admin/courses
// @access  Private/Admin
const createAdminCourse = asyncHandler(async (req, res) => {
    const { title, slug, description, durationMonths, courseType, image, certification, instructor: instructorId, price } = req.body;
    const course = new Course({
        title,
        slug: slug || title.toLowerCase().replace(/\s+/g, '-'),
        description: description || '',
        durationMonths: durationMonths || 1,
        courseType: courseType || 'online',
        image: image || '',
        certification: certification || 'No',
        instructor: instructorId,
        price: price ?? 0,
        status: 'approved',
        publishedAt: new Date(),
    });
    const created = await course.save();
    await created.populate('instructor', 'firstName lastName email username');
    res.status(201).json(created);
});

// @desc    Update course (Admin)
// @route   PUT /api/admin/courses/:id
// @access  Private/Admin
const updateAdminCourse = asyncHandler(async (req, res) => {
    const { title, slug, description, durationMonths, courseType, image, certification, instructor, price } = req.body;
    const course = await Course.findById(req.params.id);
    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }
    if (title !== undefined) course.title = title;
    if (slug !== undefined) course.slug = slug;
    if (description !== undefined) course.description = description;
    if (durationMonths !== undefined) course.durationMonths = durationMonths;
    if (courseType !== undefined) course.courseType = courseType;
    if (image !== undefined) course.image = image;
    if (certification !== undefined) course.certification = certification;
    if (instructor !== undefined) course.instructor = instructor;
    if (price !== undefined) course.price = price;
    const updated = await course.save();
    await updated.populate('instructor', 'firstName lastName email username');
    res.json(updated);
});

// @desc    Delete course (Admin)
// @route   DELETE /api/admin/courses/:id
// @access  Private/Admin
const deleteAdminCourse = asyncHandler(async (req, res) => {
    const course = await Course.findById(req.params.id);
    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }
    await course.deleteOne();
    res.json({ message: 'Course removed successfully' });
});

// @desc    Get pending users
// @route   GET /api/admin/pending-users
// @access  Private/Admin
// @desc    Get pending users
// @route   GET /api/admin/pending-users
// @access  Private/Admin
const getPendingUsers = asyncHandler(async (req, res) => {
    const users = await User.find({ status: 'pending' }).lean();

    const usersWithDetails = await Promise.all(users.map(async (user) => {
        const Payment = require('../models/Payment');
        const payments = await Payment.find({ user: user._id }).populate('course', 'title');

        const paymentHistory = payments.map(p => {
            let planValue = 1;
            if (p.plan === 'all') {
                planValue = p.course?.durationMonths || 4; // Use course duration if available
            } else if (p.plan === 'one month') {
                planValue = 1;
            }

            return {
                id: p._id,
                dueDate: p.createdAt,
                plan: planValue,
                amount: p.amount,
                receipt: p.receiptImage,
                status: p.status,
                monthPaidFor: p.monthPaidFor
            };
        });

        let courseInfo = null;
        if (payments.length > 0 && payments[0].course) {
            courseInfo = {
                id: payments[0].course._id,
                name: payments[0].course.title
            };
        }

        return {
            ...user,
            fullName: `${user.firstName} ${user.lastName}`,
            sex: user.gender,
            course: courseInfo,
            paymentHistory
        };
    }));

    res.json(usersWithDetails);
});

// @desc    Approve user account and payment
// @route   PUT /api/admin/users/:id/approve
// @access  Private/Admin
const approveUser = asyncHandler(async (req, res, next) => {
    const user = await User.findById(req.params.id);
    if (user) {
        user.status = 'active';
        await user.save();

        // Also approve their initial payment
        const Payment = require('../models/Payment');
        const payments = await Payment.find({ user: user._id, status: 'pending' });

        // Approve all pending payments for simplicity or just the initial one?
        // User snippet implies multiple? "Approve user + initial payment"
        for (const payment of payments) {
            payment.status = 'paid';
            payment.verifiedBy = req.user._id;
            payment.verifiedAt = Date.now();
            await payment.save();

            // Create enrollment if not exists
            const Enrollment = require('../models/Enrollment');
            const enrollmentExists = await Enrollment.findOne({ user: user._id, course: payment.course });
            if (!enrollmentExists) {
                await Enrollment.create({
                    user: user._id,
                    course: payment.course,
                    status: 'active'
                });
            }
        }

        res.json({ message: 'User and payments approved' });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Reject user registration
// @route   PUT /api/admin/users/:id/reject
// @access  Private/Admin
const rejectUser = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
        user.status = 'blocked';
        await user.save();
        res.json({ message: 'User registration rejected' });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Get all payments
// @route   GET /api/admin/payments
// @access  Private/Admin
const getAllPayments = asyncHandler(async (req, res) => {
    const payments = await Payment.find({}).populate('user', 'firstName lastName email').populate('course', 'title');
    res.json(payments);
});

// @desc    Approve payment for term unlock
// @route   PUT /api/admin/payments/:id/approve
// @access  Private/Admin
const approvePayment = asyncHandler(async (req, res) => {
    const payment = await Payment.findById(req.params.id);
    if (payment) {
        payment.status = 'paid';
        payment.verifiedBy = req.user._id;
        payment.verifiedAt = Date.now();
        await payment.save();
        res.json({ message: 'Payment approved' });
    } else {
        res.status(404);
        throw new Error('Payment not found');
    }
});

// @desc    Reject payment
// @route   PUT /api/admin/payments/:id/reject
// @access  Private/Admin
const rejectPayment = asyncHandler(async (req, res) => {
    const payment = await Payment.findById(req.params.id);
    if (payment) {
        payment.status = 'rejected';
        await payment.save();
        res.json({ message: 'Payment rejected' });
    } else {
        res.status(404);
        throw new Error('Payment not found');
    }
});

// @desc    Add a term (Admin)
// @route   POST /api/admin/terms
// @access  Private/Admin
const addAdminTerm = asyncHandler(async (req, res) => {
    const { courseId, termNumber, startDate, endDate } = req.body;
    const course = await Course.findById(courseId);
    if (course) {
        course.terms.push({ title: `Term ${termNumber}`, termNumber, startDate, endDate });
        await course.save();
        res.status(201).json(course.terms);
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Get course revisions
// @route   GET /api/admin/course-revisions
// @access  Private/Admin
const getCourseRevisions = asyncHandler(async (req, res) => {
    const CourseRevision = require('../models/CourseRevision');
    const revisions = await CourseRevision.find({}).populate('courseId', 'title').populate('instructorId', 'firstName lastName');
    res.json(revisions);
});

// @desc    Approve course revision
// @route   PUT /api/admin/course-revisions/:id/approve
// @access  Private/Admin
const approveCourseRevision = asyncHandler(async (req, res) => {
    const CourseRevision = require('../models/CourseRevision');
    const revision = await CourseRevision.findById(req.params.id);
    if (revision) {
        const course = await Course.findById(revision.courseId);
        if (course) {
            // Apply changes
            Object.assign(course, revision.changes);
            await course.save();
            revision.status = 'approved';
            await revision.save();
            res.json({ message: 'Revision approved and applied' });
        } else {
            res.status(404);
            throw new Error('Course not found');
        }
    } else {
        res.status(404);
        throw new Error('Revision not found');
    }
});

// @desc    Get all users
// @route   GET /api/admin/users
// @access  Private/Admin
const getAllUsers = asyncHandler(async (req, res) => {
    const { role } = req.query;
    const filter = role ? { role } : {};
    const users = await User.find(filter);
    res.json(users);
});

// @desc    Update user status
// @route   PUT /api/admin/users/:id/status
// @access  Private/Admin
const updateUserStatus = asyncHandler(async (req, res) => {
    const { status } = req.body;
    const user = await User.findById(req.params.id);
    if (user) {
        user.status = status;
        await user.save();
        res.json({ message: `User status updated to ${status}` });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Get course approvals
// @route   GET /api/admin/course-approvals
// @access  Private/Admin
const getCourseApprovals = asyncHandler(async (req, res) => {
    const courses = await Course.find({ status: 'pending' }).populate('instructor', 'firstName lastName');
    res.json(courses);
});

// @desc    Get admin notifications
// @route   GET /api/admin/notifications
// @access  Private/Admin
const getNotifications = asyncHandler(async (req, res) => {
    const notifications = [];

    const formatDate = (date) => {
        if (!date) return "";
        const d = new Date(date);
        const time = d.toLocaleString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
        const dayMonthYear = d.toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        return `${time} ${dayMonthYear} ,`;
    };

    // 1. Pending Registrations
    const pendingUsers = await User.find({ status: 'pending' }).sort({ createdAt: -1 });
    pendingUsers.forEach(user => {
        notifications.push({
            id: user._id, // Using _id as id
            type: "PENDING_REGISTRATION",
            role: user.role,
            person_name: `${user.firstName} ${user.lastName}`,
            title: "New Registration",
            image: user.profile?.photoUrl || user.photo || "",
            date: formatDate(user.createdAt),
            createdAt: user.createdAt,
            linkId: user._id // Useful for frontend navigation
        });
    });

    // 2. Pending Payments
    const Payment = require('../models/Payment');
    const pendingPayments = await Payment.find({ status: 'pending' })
        .populate('user', 'firstName lastName photo role')
        .populate('course', 'title')
        .sort({ createdAt: -1 });

    pendingPayments.forEach(payment => {
        if (payment.user) {
            notifications.push({
                id: payment._id,
                type: "PENDING_PAYMENT",
                role: payment.user.role || 'student',
                person_name: `${payment.user.firstName} ${payment.user.lastName}`,
                title: `Payment for ${payment.course ? payment.course.title : 'Course'}`,
                image: payment.user.photo || "",
                date: formatDate(payment.createdAt),
                createdAt: payment.createdAt,
                linkId: payment._id
            });
        }
    });

    // 3. Course Creation/Update Requests (Pending Courses)
    const pendingCourses = await Course.find({ status: 'pending' }).populate('instructor', 'firstName lastName photo role').sort({ createdAt: -1 });
    pendingCourses.forEach(course => {
        if (course.instructor) {
            notifications.push({
                id: course._id,
                type: "COURSE_CREATION_REQUEST",
                role: "instructor",
                person_name: `${course.instructor.firstName} ${course.instructor.lastName}`,
                title: `Course Approval: ${course.title}`,
                image: course.instructor.photo || "",
                date: formatDate(course.createdAt),
                createdAt: course.createdAt,
                linkId: course._id
            });
        }
    });

    // 4. Course Update Requests (Revisions)
    const CourseRevision = require('../models/CourseRevision');
    const pendingRevisions = await CourseRevision.find({ status: 'pending' }).populate('instructorId', 'firstName lastName photo role').populate('courseId', 'title').sort({ createdAt: -1 });
    pendingRevisions.forEach(revision => {
        if (revision.instructorId) {
            notifications.push({
                id: revision._id,
                type: "COURSE_UPDATE_REQUEST",
                role: "instructor",
                person_name: `${revision.instructorId.firstName} ${revision.instructorId.lastName}`,
                title: `Revision for: ${revision.courseId ? revision.courseId.title : 'Course'}`,
                image: revision.instructorId.photo || "",
                date: formatDate(revision.createdAt),
                createdAt: revision.createdAt,
                linkId: revision._id
            });
        }
    });

    // Sort all by date desc (using the actual Date objects if available, or parsing the ISO strings)
    notifications.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    // Remove the extra createdAt field before sending if we want to be strictly clean,
    // but the user didn't specify it *shouldn't* be there, and it's helpful.
    // However, to match the "Blue" format exactly, let's remove it.
    const cleanNotifications = notifications.map(({ createdAt, ...rest }) => rest);

    res.json(cleanNotifications);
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
    getUsersByRole,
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
};
