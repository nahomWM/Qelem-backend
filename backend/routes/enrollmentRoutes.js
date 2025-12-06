const express = require('express');
const router = express.Router();
const {
    enrollCourse,
    getMyCourses,
    updateProgress,
    getInstructorStudents,
} = require('../controllers/enrollmentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, enrollCourse);
router.route('/my-courses').get(protect, getMyCourses);
router.route('/instructor-students').get(protect, getInstructorStudents); // Add this
router.route('/:id/progress').put(protect, updateProgress);

module.exports = router;
