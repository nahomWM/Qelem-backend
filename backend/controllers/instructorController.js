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

// @desc    Get all courses assigned to instructor
// @route   GET /api/instructor/:id/courses
// @access  Private/Instructor
const getInstructorCourses = asyncHandler(async (req, res) => {
    const courses = await Course.find({ instructor: req.params.id });
    res.json(courses);
});

// @desc    Get instructor dashboard overview
// @route   GET /api/instructor/:id/dashboard
// @access  Private/Instructor
const getInstructorDashboard = asyncHandler(async (req, res) => {
    const instructorId = req.params.id;
    const courses = await Course.find({ instructor: instructorId });
    const courseIds = courses.map(c => c._id);
    const students = await Enrollment.find({ course: { $in: courseIds } });

    res.json({
        courses: courses.length,
        students: students.length,
        assignments: 0 // Placeholder for pending assignments
    });
});

// @desc    Propose a new course
// @route   POST /api/instructor/:id/courses
// @access  Private/Instructor
const proposeCourse = asyncHandler(async (req, res) => {
    const { title, description, shortDescription, fullDescription, price, level, durationMonths, terms, image } = req.body;
    const course = await Course.create({
        title,
        description,
        shortDescription,
        fullDescription,
        price,
        level,
        durationMonths,
        terms,
        image,
        instructor: req.params.id,
        status: 'pending',
        slug: title.toLowerCase().replace(/ /g, '-') + '-' + Date.now()
    });
    res.status(201).json(course);
});

// @desc    Update course content (needs admin approval)
// @route   PUT /api/instructor/:id/courses/:courseId
// @access  Private/Instructor
const updateCourseContent = asyncHandler(async (req, res) => {
    const CourseRevision = require('../models/CourseRevision');
    const revision = await CourseRevision.create({
        courseId: req.params.courseId,
        instructorId: req.params.id,
        changes: req.body,
        status: 'pending'
    });
    res.json(revision);
});

// @desc    Get terms and lessons for a course
// @route   GET /api/instructor/:id/courses/:courseId/terms
// @access  Private/Instructor
const getInstructorCourseTerms = asyncHandler(async (req, res) => {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }
    res.json(course.terms);
});

// @desc    Grade a project/assignment
// @route   POST /api/instructor/:id/courses/:courseId/assignments/:projectId/grade
// @access  Private/Instructor
const gradeAssignment = asyncHandler(async (req, res) => {
    const { grade, feedback } = req.body;
    // Logic to update submission grade
    res.json({ message: 'Assignment graded successfully' });
});

// @desc    Send reminder email to student
// @route   POST /api/instructor/:id/students/:studentId/reminder
// @access  Private/Instructor
const sendReminder = asyncHandler(async (req, res) => {
    // Logic to send email
    res.json({ message: 'Reminder sent successfully' });
});

// @desc    Add a term to a course
// @route   POST /api/instructor/courses/:courseId/terms
// @access  Private/Instructor
const addTerm = asyncHandler(async (req, res) => {
    const { title, termNumber, startDate, endDate } = req.body;
    const course = await Course.findById(req.params.courseId);
    if (course) {
        course.terms.push({ title, termNumber, startDate, endDate });
        await course.save();
        res.status(201).json(course.terms);
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Add a lesson to a term
// @route   POST /api/instructor/courses/:courseId/terms/:termNumber/lessons
// @access  Private/Instructor
const addLesson = asyncHandler(async (req, res) => {
    const { title, description } = req.body;
    const course = await Course.findById(req.params.courseId);
    if (course) {
        const term = course.terms.find(t => t.termNumber == req.params.termNumber);
        if (term) {
            term.topics.push({ title, description });
            await course.save();
            res.status(201).json(term.topics);
        } else {
            res.status(404);
            throw new Error('Term not found');
        }
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Add material to a lesson
// @route   POST /api/instructor/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/materials
// @access  Private/Instructor
const addMaterial = asyncHandler(async (req, res) => {
    const { title, url, type } = req.body;
    const course = await Course.findById(req.params.courseId);
    if (course) {
        const term = course.terms.find(t => t.termNumber == req.params.termNumber);
        const lesson = term ? term.topics[req.params.lessonIndex] : null;
        if (lesson) {
            lesson.resources.push({ title, url, type });
            await course.save();
            res.status(201).json(lesson.resources);
        } else {
            res.status(404);
            throw new Error('Lesson not found');
        }
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Add quiz to a lesson
// @route   POST /api/instructor/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/quizzes
// @access  Private/Instructor
const addQuiz = asyncHandler(async (req, res) => {
    const { title } = req.body;
    const course = await Course.findById(req.params.courseId);
    if (course) {
        const term = course.terms.find(t => t.termNumber == req.params.termNumber);
        const lesson = term ? term.topics[req.params.lessonIndex] : null;
        if (lesson) {
            lesson.quizzes.push({ title, questions: [] });
            await course.save();
            res.status(201).json(lesson.quizzes);
        } else {
            res.status(404);
            throw new Error('Lesson not found');
        }
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Add question to a quiz
// @route   POST /api/instructor/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/quizzes/:quizIndex/questions
// @access  Private/Instructor
const addQuestion = asyncHandler(async (req, res) => {
    const { question, options, correctAnswer } = req.body;
    const course = await Course.findById(req.params.courseId);
    if (course) {
        const term = course.terms.find(t => t.termNumber == req.params.termNumber);
        const lesson = term ? term.topics[req.params.lessonIndex] : null;
        const quiz = lesson ? lesson.quizzes[req.params.quizIndex] : null;
        if (quiz) {
            quiz.questions.push({ question, options, correctAnswer });
            await course.save();
            res.status(201).json(quiz.questions);
        } else {
            res.status(404);
            throw new Error('Quiz not found');
        }
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Add project to a lesson
// @route   POST /api/instructor/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/projects
// @access  Private/Instructor
const addProject = asyncHandler(async (req, res) => {
    const { title, description, deadline } = req.body;
    const course = await Course.findById(req.params.courseId);
    if (course) {
        const term = course.terms.find(t => t.termNumber == req.params.termNumber);
        const lesson = term ? term.topics[req.params.lessonIndex] : null;
        if (lesson) {
            lesson.projects.push({ title, description, deadline });
            await course.save();
            res.status(201).json(lesson.projects);
        } else {
            res.status(404);
            throw new Error('Lesson not found');
        }
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Add lesson text
// @route   POST /api/instructor/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/text
// @access  Private/Instructor
const addLessonText = asyncHandler(async (req, res) => {
    const { text } = req.body;
    const course = await Course.findById(req.params.courseId);
    if (course) {
        const term = course.terms.find(t => t.termNumber == req.params.termNumber);
        const lesson = term ? term.topics[req.params.lessonIndex] : null;
        if (lesson) {
            lesson.text = text;
            await course.save();
            res.status(201).json({ text: lesson.text });
        } else {
            res.status(404);
            throw new Error('Lesson not found');
        }
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    List student projects/assignments for a course
// @route   GET /api/instructor/:id/courses/:courseId/assignments
// @access  Private/Instructor
const getInstructorAssignments = asyncHandler(async (req, res) => {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
        res.status(404);
        throw new Error('Course not found');
    }
    // In a real app, we would fetch submissions. For now, return course projects.
    res.json(course.projects);
});

// @desc    Send feedback to student
// @route   POST /api/instructor/:id/courses/:courseId/assignments/:projectId/feedback
// @access  Private/Instructor
const sendFeedback = asyncHandler(async (req, res) => {
    const { feedback } = req.body;
    // Logic to send feedback
    res.json({ message: 'Feedback sent successfully' });
});

// @desc    Get student progress
// @route   GET /api/instructor/:id/students/:studentId/progress
// @access  Private/Instructor
const getStudentProgress = asyncHandler(async (req, res) => {
    const enrollment = await Enrollment.findOne({ user: req.params.studentId }).populate('course', 'title');
    if (enrollment) {
        res.json({
            course: enrollment.course.title,
            progress: enrollment.overallProgress,
            completedTopics: enrollment.completedTopics.length
        });
    } else {
        res.status(404);
        throw new Error('Enrollment not found');
    }
});

// @desc    Get instructor profile
// @route   GET /api/instructor/:id/profile
// @access  Private/Instructor
const getInstructorProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id).select('-password');
    if (user) {
        res.json(user);
    } else {
        res.status(404);
        throw new Error('Instructor not found');
    }
});

// @desc    Update instructor profile
// @route   PUT /api/instructor/:id/profile
// @access  Private/Instructor
const updateInstructorProfile = asyncHandler(async (req, res) => {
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
        throw new Error('Instructor not found');
    }
});

module.exports = {
    getDashboardStats,
    getMyStudents,
    getCourseStudents,
    getCourseAnalytics,
    getRecentEnrollments,
    getInstructorDashboard,
    proposeCourse,
    updateCourseContent,
    getInstructorCourseTerms,
    gradeAssignment,
    sendReminder,
    addTerm,
    addLesson,
    addMaterial,
    addQuiz,
    addQuestion,
    addProject,
    addLessonText,
    getInstructorCourses,
    getInstructorAssignments,
    sendFeedback,
    getStudentProgress,
    getInstructorProfile,
    updateInstructorProfile
};
