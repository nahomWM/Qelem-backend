const asyncHandler = require('express-async-handler');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

// @desc    Enroll in a course
// @route   POST /api/enrollments
// @access  Private
const enrollCourse = asyncHandler(async (req, res) => {
    const { courseId } = req.body;

    const course = await Course.findById(courseId);

    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }

    const enrollmentExists = await Enrollment.findOne({
        user: req.user._id,
        course: courseId,
    });

    if (enrollmentExists) {
        res.status(400);
        throw new Error('Already enrolled in this course');
    }

    const enrollment = await Enrollment.create({
        user: req.user._id,
        course: courseId,
        status: 'active',
    });

    res.status(201).json(enrollment);
});

// @desc    Get my enrolled courses
// @route   GET /api/enrollments/my-courses
// @access  Private
const getMyCourses = asyncHandler(async (req, res) => {
    const enrollments = await Enrollment.find({ user: req.user._id }).populate(
        'course'
    );
    res.json(enrollments);
});

// @desc    Update course progress
// @route   PUT /api/enrollments/:id/progress
// @access  Private
const updateProgress = asyncHandler(async (req, res) => {
    const { completedTopicId } = req.body;
    const enrollment = await Enrollment.findById(req.params.id);

    if (!enrollment) {
        res.status(404);
        throw new Error('Enrollment not found');
    }

    if (enrollment.user.toString() !== req.user._id.toString()) {
        res.status(401);
        throw new Error('Not authorized');
    }

    // Add topic to completed list if not already there
    if (!enrollment.completedTopics.includes(completedTopicId)) {
        enrollment.completedTopics.push(completedTopicId);
    }

    // Calculate overall progress
    // Note: This requires fetching the course to get total topics count
    const course = await Course.findById(enrollment.course);
    let totalTopics = 0;
    course.terms.forEach((term) => {
        totalTopics += term.topics.length;
    });

    if (totalTopics > 0) {
        enrollment.overallProgress = Math.round(
            (enrollment.completedTopics.length / totalTopics) * 100
        );
    }

    if (enrollment.overallProgress === 100) {
        enrollment.status = 'completed';
        // Issue certificate logic here
        enrollment.certification = {
            issued: true,
            issueDate: Date.now(),
            certificateId: `CERT-${Date.now()}`
        }
    }

    await enrollment.save();

    res.json(enrollment);
});

// @desc    Get students enrolled in instructor's courses
// @route   GET /api/enrollments/instructor-students
// @access  Private/Instructor
const getInstructorStudents = asyncHandler(async (req, res) => {
    // Find courses taught by this instructor
    const courses = await Course.find({ instructor: req.user._id });
    const courseIds = courses.map(c => c._id);

    // Find enrollments for these courses
    const enrollments = await Enrollment.find({ course: { $in: courseIds } })
        .populate('user', 'firstName lastName email profile')
        .populate('course', 'title');

    res.json(enrollments);
});

module.exports = {
    enrollCourse,
    getMyCourses,
    updateProgress,
    getInstructorStudents,
};
