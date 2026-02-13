const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const Payment = require('../models/Payment');

// @desc    Get student dashboard data
// @route   GET /api/student/dashboard
// @access  Private/Student
const getDashboard = asyncHandler(async (req, res) => {
    const enrollments = await Enrollment.find({ user: req.user._id }).populate('course');
    const payments = await Payment.find({ user: req.user._id });

    // Calculate overall progress and current term
    const enrolledCourses = enrollments.map(e => ({
        id: e.course._id,
        title: e.course.title,
        progress: e.overallProgress,
        status: e.status
    }));

    // For simplicity, take the first active enrollment's current term
    const activeEnrollment = enrollments.find(e => e.status === 'active');
    let currentTerm = 1;
    if (activeEnrollment) {
        // Logic to determine current term based on progress or date
        currentTerm = Math.ceil((activeEnrollment.completedTopics.length / (activeEnrollment.course.terms.length || 1)) * activeEnrollment.course.terms.length) || 1;
    }

    res.json({
        enrolledCourses,
        currentTerm,
        progress: activeEnrollment ? activeEnrollment.overallProgress : 0,
        paymentStatus: payments.length > 0 ? payments[payments.length - 1].status : 'none'
    });
});

// @desc    Get student profile
// @route   GET /api/student/profile
// @access  Private/Student
const getProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select('-password');
    const enrollments = await Enrollment.find({ user: req.user._id }).populate('course', 'title');

    if (user) {
        res.json({
            id: user._id,
            fullName: `${user.firstName} ${user.lastName}`,
            email: user.email,
            enrolledCourses: enrollments.map(e => e.course.title),
            photo: user.photo
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Update student profile
// @route   PUT /api/student/profile
// @access  Private/Student
const updateProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        if (req.body.fullName) {
            const nameParts = req.body.fullName.split(' ');
            user.firstName = nameParts[0] || user.firstName;
            user.lastName = nameParts.slice(1).join(' ') || user.lastName;
        }
        user.email = req.body.email || user.email;
        if (req.body.password) {
            user.password = req.body.password;
        }
        if (req.body.photo) {
            user.photo = req.body.photo;
        }

        const updatedUser = await user.save();
        res.json({
            first_name: updatedUser.firstName,
            last_name: updatedUser.lastName,
            email: updatedUser.email,
            phone: updatedUser.phoneNumber,
            role: "Student",
            location: updatedUser.location || "Addis Ababa, AA",
            photo: updatedUser.photo || "",
            bio: updatedUser.bio || "",
            linkedin: updatedUser.linkedin || "",
            github: updatedUser.github || "",
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});

// @desc    Get student courses
// @route   GET /api/student/courses
// @access  Private/Student
const getStudentCourses = asyncHandler(async (req, res) => {
    const enrollments = await Enrollment.find({ user: req.user._id }).populate('course');
    res.json(enrollments.map(e => ({
        id: e.course._id,
        title: e.course.title,
        progress: e.overallProgress,
        status: e.status
    })));
});

// @desc    Get course terms with lock/unlock logic
// @route   GET /api/student/courses/:courseId/terms
// @access  Private/Student
const getCourseTerms = asyncHandler(async (req, res) => {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }

    const payments = await Payment.find({ user: req.user._id, course: req.params.courseId });
    const enrollment = await Enrollment.findOne({ user: req.user._id, course: req.params.courseId });

    const terms = course.terms.map(term => {
        let status = 'locked';
        let unlockReason = 'none';

        const now = new Date();
        const dateReached = term.startDate ? now >= term.startDate : true;

        // Check if payment for this term exists and is approved
        const termPayment = payments.find(p => p.monthPaidFor === `Month ${term.termNumber}` && p.status === 'paid');
        const fullPayment = payments.find(p => p.plan === 'all' && p.status === 'paid');
        const paymentMade = !!(termPayment || fullPayment);

        if (dateReached && paymentMade) {
            status = 'unlocked';
        } else if (!dateReached) {
            unlockReason = 'date_not_reached';
        } else if (!paymentMade) {
            unlockReason = 'payment_pending';
        }

        return {
            termNumber: term.termNumber,
            title: term.title,
            status,
            unlockReason
        };
    });

    res.json(terms);
});

// @desc    Get assessments for a term
// @route   GET /api/student/assessments/:termId
// @access  Private/Student
const getAssessments = asyncHandler(async (req, res) => {
    // In our schema, terms are nested in Course. termId here would be the _id of the term in course.terms
    const course = await Course.findOne({ 'terms._id': req.params.termId });
    if (!course) {
        res.status(404);
        throw new Error('Term not found');
    }

    const term = course.terms.id(req.params.termId);

    // Extract quizzes and projects from all topics in the term
    let quizzes = [];
    let projects = [];

    term.topics.forEach(topic => {
        if (topic.quizzes) quizzes = quizzes.concat(topic.quizzes);
        if (topic.projects) projects = projects.concat(topic.projects);
    });

    res.json({
        quizzes,
        tests: [], // Tests could be a specific type of quiz
        projects
    });
});

// @desc    Submit quiz
// @route   POST /api/student/quiz/submit
// @access  Private/Student
const submitQuiz = asyncHandler(async (req, res) => {
    const { quizId, answers } = req.body;
    // Logic to grade quiz and update progress
    res.json({ message: 'Quiz submitted successfully', score: 100 }); // Placeholder
});

// @desc    Submit test
// @route   POST /api/student/test/submit
// @access  Private/Student
const submitTest = asyncHandler(async (req, res) => {
    const { testId, answers } = req.body;
    // Logic to grade test
    res.json({ message: 'Test submitted successfully', score: 100 });
});

// @desc    Submit project
// @route   POST /api/student/project/submit
// @access  Private/Student
const submitProject = asyncHandler(async (req, res) => {
    const { projectId, submissionFile } = req.body;
    // Logic to store submission
    res.json({ message: 'Project submitted successfully' });
});

// @desc    Get course progress
// @route   GET /api/student/progress/:courseId
// @access  Private/Student
const getCourseProgress = asyncHandler(async (req, res) => {
    const enrollment = await Enrollment.findOne({ user: req.user._id, course: req.params.courseId });
    if (!enrollment) {
        res.status(404);
        throw new Error('Enrollment not found');
    }

    const course = await Course.findById(req.params.courseId);
    let totalLessons = 0;
    course.terms.forEach(t => totalLessons += t.topics.length);

    res.json({
        completedLessons: enrollment.completedTopics.length,
        totalLessons,
        percentage: enrollment.overallProgress
    });
});

// @desc    Submit payment
// @route   POST /api/student/payment
// @access  Private/Student
const submitPayment = asyncHandler(async (req, res) => {
    const { courseId, bankName, bankCode, amount, plan, receipt } = req.body;

    const payment = await Payment.create({
        user: req.user._id,
        course: courseId,
        bankName,
        bankCode,
        amount,
        plan,
        receiptImage: receipt,
        method: 'bank',
        status: 'pending'
    });

    res.status(201).json(payment);
});

// @desc    Get payment history
// @route   GET /api/student/payments
// @access  Private/Student
const getPayments = asyncHandler(async (req, res) => {
    const payments = await Payment.find({ user: req.user._id }).populate('course', 'title');
    res.json(payments.map(p => ({
        id: p._id,
        course: p.course.title,
        amount: p.amount,
        month: p.monthPaidFor,
        status: p.status
    })));
});

// @desc    Get certificate
// @route   GET /api/student/certificate/:courseId
// @access  Private/Student
const getCertificate = asyncHandler(async (req, res) => {
    const enrollment = await Enrollment.findOne({ user: req.user._id, course: req.params.courseId });
    if (enrollment && enrollment.certification && enrollment.certification.issued) {
        res.json({
            id: enrollment.certification.certificateId,
            course: enrollment.course,
            issuedDate: enrollment.certification.issueDate,
            certificateUrl: `/api/certificates/${enrollment.certification.certificateId}` // Placeholder
        });
    } else {
        res.status(404);
        throw new Error('Certificate not found or not yet issued');
    }
});

// @desc    Get student profile by ID
// @route   GET /api/students/:id/profile
// @access  Private
const getStudentProfileById = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id).select('-password');
    if (user) {
        res.json(user);
    } else {
        res.status(404);
        throw new Error('Student not found');
    }
});

// @desc    Update student profile by ID
// @route   PUT /api/students/:id/profile
// @access  Private
const updateStudentProfileById = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
        user.firstName = req.body.firstName || user.firstName;
        user.lastName = req.body.lastName || user.lastName;
        user.email = req.body.email || user.email;
        if (req.body.password) user.password = req.body.password;

        const updatedUser = await user.save();
        res.json(updatedUser);
    } else {
        res.status(404);
        throw new Error('Student not found');
    }
});

// @desc    Get complete student profile with courses (frontend format)
// @route   GET /student/profile/full
// @access  Private/Student
const getStudentProfileFull = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id).select('-password');
    const enrollments = await Enrollment.find({ user: req.user._id })
        .populate('course');

    // Calculate overall progress
    const totalProgress = enrollments.reduce((sum, e) => sum + (e.overallProgress || 0), 0);
    const overall_progress = enrollments.length > 0 ? Math.round(totalProgress / enrollments.length) : 0;

    // Format applied courses
    const applied_courses = await Promise.all(enrollments.map(async (enrollment) => {
        const course = enrollment.course;
        const payments = await Payment.find({
            user: req.user._id,
            course: course._id
        }).sort('createdAt');

        // Format payment months
        const duration = course.durationMonths || 3;
        const months = {};
        for (let i = 1; i <= duration; i++) {
            const payment = payments.find(p => p.plan === `month_${i}` || (i === 1 && p.plan === 'one month'));
            months[`month_${i}`] = {
                date: payment?.createdAt ? new Date(payment.createdAt).toLocaleDateString() : "",
                status: payment?.status === 'paid' ? "paied" : "",
                amount: payment?.amount || ""
            };
        }

        const paidCount = payments.filter(p => p.status === 'paid').length;
        const paymentStatus = paidCount === 0 ? "eligible" :
            paidCount < duration ? "warning" : "paid";

        return {
            id: course._id,
            course_id: course._id,
            course_name: course.title,
            progress: enrollment.overallProgress || 0,
            price: course.price || 500,
            duration: course.durationMonths || 3,
            applied_date: enrollment.createdAt,
            payment: {
                status: paymentStatus,
                months: months
            },
            terms: course.terms.map((term, index) => ({
                id: index + 1,
                term: `Term ${term.termNumber}`,
                title: term.title,
                progress: 0, // Can be calculated from completedTopics
                test: "pending"
            })),
            certification: enrollment.certificateIssued ? {
                cert_id: `CERT-${enrollment._id.toString().slice(-6).toUpperCase()}`,
                title: course.title,
                issued: true,
                issueDate: enrollment.certificateIssuedDate,
                message: "Congrats on your certification! Your hard work and dedication really shine. Keep reaching for the stars!"
            } : {
                cert_id: null,
                title: course.title,
                issued: false,
                issueDate: null,
                message: ""
            }
        };
    }));

    res.json({
        id: user._id,
        first_name: user.firstName,
        last_name: user.lastName,
        email: user.email,
        phone: user.phoneNumber,
        username: user.username,
        education_level: user.educationLevel,
        location: user.location || user.city || 'Addis Ababa, AA',
        role: "Student",
        enrolled: enrollments.length > 0,
        registration_date: user.createdAt,
        overall_progress: overall_progress,
        applied_courses: applied_courses,
        photo: user.photo || "",
        bio: user.profile?.bio || "",
        linkedin: user.profile?.linkedin || "",
        github: user.profile?.github || "",
        skills: user.profile?.skills || []
    });
});

// @desc    Get payment status for a course
// @route   GET /student/courses/:courseId/payment-status
// @access  Private/Student
const getCoursePaymentStatus = asyncHandler(async (req, res) => {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }

    const payments = await Payment.find({
        user: req.user._id,
        course: req.params.courseId
    }).sort('createdAt');

    const duration = course.durationMonths || 3;
    const months = {};

    for (let i = 1; i <= duration; i++) {
        const payment = payments.find(p => p.plan === `month_${i}` || (i === 1 && p.plan === 'one month'));
        months[`month_${i}`] = {
            date: payment?.createdAt ? new Date(payment.createdAt).toLocaleDateString() : "",
            status: payment?.status === 'paid' ? "paied" : "",
            amount: payment?.amount || ""
        };
    }

    const paidCount = payments.filter(p => p.status === 'paid').length;
    const status = paidCount === 0 ? "eligible" :
        paidCount < duration ? "warning" : "paid";

    res.json({
        status: status,
        months: months,
        total_paid: paidCount,
        total_months: duration
    });
});

module.exports = {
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
};
