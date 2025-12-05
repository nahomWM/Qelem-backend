const express = require('express');
const router = express.Router();
const {
    enrollCourse,
    getMyCourses,
    updateProgress,
} = require('../controllers/enrollmentController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, enrollCourse);
router.route('/my-courses').get(protect, getMyCourses);
router.route('/:id/progress').put(protect, updateProgress);

module.exports = router;
