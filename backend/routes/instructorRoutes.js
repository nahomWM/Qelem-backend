const express = require('express');
const router = express.Router();
const {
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
} = require('../controllers/instructorController');
const { protect, instructor } = require('../middleware/authMiddleware');

// All routes require instructor authentication
router.use(protect);
router.use(instructor);

// Dashboard routes
router.get('/:id/dashboard', getInstructorDashboard);
router.get('/dashboard/stats', getDashboardStats);
router.get('/enrollments/recent', getRecentEnrollments);

// Course management routes
router.get('/:id/courses', getInstructorCourses);
router.post('/:id/courses', proposeCourse);
router.put('/:id/courses/:courseId', updateCourseContent);
router.get('/:id/courses/:courseId/terms', getInstructorCourseTerms);

// Content management routes
router.post('/courses/:courseId/terms', addTerm);
router.post('/courses/:courseId/terms/:termNumber/lessons', addLesson);
router.post('/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/materials', addMaterial);
router.post('/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/quizzes', addQuiz);
router.post('/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/quizzes/:quizIndex/questions', addQuestion);
router.post('/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/projects', addProject);
router.post('/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/text', addLessonText);

router.get('/:id/courses/:courseId/assignments', getInstructorAssignments);
router.post('/:id/courses/:courseId/assignments/:projectId/feedback', sendFeedback);

// Student management routes
router.get('/students', getMyStudents);
router.get('/courses/:id/students', getCourseStudents);
router.get('/:id/students/:studentId/progress', getStudentProgress);
router.post('/:id/students/:studentId/reminder', sendReminder);

// Analytics & Grading
router.get('/courses/:id/analytics', getCourseAnalytics);
router.post('/:id/courses/:courseId/assignments/:projectId/grade', gradeAssignment);

// Profile routes
router.get('/:id/profile', getInstructorProfile);
router.put('/:id/profile', updateInstructorProfile);

module.exports = router;
