const asyncHandler = require('express-async-handler');
const Course = require('../models/Course');

// @desc    Fetch all courses
// @route   GET /api/courses
// @access  Public
const getCourses = asyncHandler(async (req, res) => {
    const courses = await Course.find({ status: 'approved' })
        .select('title category shortDescription fullDescription durationMonths price image')
        .populate('instructor', 'username firstName lastName');

    // Map durationMonths to duration and ensure description/image alignment
    const formattedCourses = courses.map(course => {
        const imagePath = course.image ? (course.image.startsWith('http') ? course.image : `${req.protocol}://${req.get('host')}${course.image.startsWith('/') ? '' : '/'}${course.image}`) : '';
        return {
            id: course._id,
            title: course.title,
            duration: `${course.durationMonths} months`,
            price: course.price,
            description: course.shortDescription || course.description,
            image: imagePath
        };
    });

    res.json(formattedCourses);
});

// @desc    Fetch single course
// @route   GET /api/courses/:id
// @access  Public
const getCourseById = asyncHandler(async (req, res) => {
    const course = await Course.findById(req.params.id)
        .populate('instructor', 'username firstName lastName email');

    if (course) {
        // Format outline to use topic descriptions for content
        const outline = course.terms.map((term, index) => ({
            term: term.termNumber,
            title: term.title,
            content: term.topics.map(t => t.description || t.title).join(' ')
        }));

        const imagePath = course.image ? (course.image.startsWith('http') ? course.image : `${req.protocol}://${req.get('host')}${course.image.startsWith('/') ? '' : '/'}${course.image}`) : '';
        const videoPath = course.introVideo ? (course.introVideo.startsWith('http') ? course.introVideo : `${req.protocol}://${req.get('host')}${course.introVideo.startsWith('/') ? '' : '/'}${course.introVideo}`) : '';

        res.json({
            id: course._id,
            title: course.title,
            skills: course.skills,
            duration: `${course.durationMonths} months`,
            price: course.price,
            instructor: `${course.instructor.firstName} ${course.instructor.lastName}`,
            level: course.level,
            description: course.fullDescription || course.description,
            image: imagePath,
            intro_video: videoPath,
            outline: outline,
            was_price: course.wasPrice
        });
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Create a course
// @route   POST /api/courses
// @access  Private/Instructor
const createCourse = asyncHandler(async (req, res) => {
    const { title, slug, description, price, durationMonths, terms, image, courseType, certification } = req.body;

    const course = new Course({
        title,
        slug,
        description,
        price,
        durationMonths,
        terms,
        image,
        courseType: courseType || 'online',
        certification: certification || 'No',
        instructor: req.user._id,
        status: 'approved',
    });

    const createdCourse = await course.save();
    await createdCourse.populate('instructor', 'username firstName lastName email');
    res.status(201).json(createdCourse);
});

// @desc    Update a course
// @route   PUT /api/courses/:id
// @access  Private/Instructor
const updateCourse = asyncHandler(async (req, res) => {
    const { title, slug, description, price, durationMonths, terms, image, courseType, certification } = req.body;

    const course = await Course.findById(req.params.id);

    if (course) {
        // Check if user is the instructor of this course or an admin
        if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            res.status(403);
            throw new Error('Not authorized to update this course');
        }

        course.title = title || course.title;
        course.slug = slug || course.slug;
        course.description = description || course.description;
        course.price = price !== undefined ? price : course.price;
        course.durationMonths = durationMonths || course.durationMonths;
        course.terms = terms || course.terms;
        course.image = image !== undefined ? image : course.image;
        if (courseType !== undefined) course.courseType = courseType;
        if (certification !== undefined) course.certification = certification;

        const updatedCourse = await course.save();
        await updatedCourse.populate('instructor', 'username firstName lastName email');
        res.json(updatedCourse);
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Delete a course
// @route   DELETE /api/courses/:id
// @access  Private/Instructor/Admin
const deleteCourse = asyncHandler(async (req, res) => {
    const course = await Course.findById(req.params.id);

    if (course) {
        // Check if user is the instructor of this course or an admin
        if (course.instructor.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
            res.status(403);
            throw new Error('Not authorized to delete this course');
        }

        await course.deleteOne();
        res.json({ message: 'Course removed successfully' });
    } else {
        res.status(404);
        throw new Error('Course not found');
    }
});

// @desc    Get courses by instructor
// @route   GET /api/courses/instructor/:instructorId
// @access  Public
const getInstructorCourses = asyncHandler(async (req, res) => {
    const courses = await Course.find({
        instructor: req.params.instructorId,
        status: 'approved'
    }).populate('instructor', 'username firstName lastName');

    res.json(courses);
});

// @desc    Get instructor's own courses (including all statuses)
// @route   GET /api/courses/my-courses
// @access  Private/Instructor
const getMyCourses = asyncHandler(async (req, res) => {
    const courses = await Course.find({ instructor: req.user._id })
        .populate('instructor', 'username firstName lastName')
        .sort({ createdAt: -1 });

    res.json(courses);
});

module.exports = {
    getCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse,
    getInstructorCourses,
    getMyCourses,
};
