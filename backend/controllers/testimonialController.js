const asyncHandler = require('express-async-handler');
const Testimonial = require('../models/Testimonial');

// @desc    Fetch all testimonials
// @route   GET /api/testimonials
// @access  Public
const getTestimonials = asyncHandler(async (req, res) => {
    const testimonials = await Testimonial.find({});
    res.json(testimonials);
});

// @desc    Create a testimonial (full name, position, image, comment, normal/highlight)
// @route   POST /api/testimonials
// @access  Private/Admin
const createTestimonial = asyncHandler(async (req, res) => {
    const { name, role, message, image, rating, highlight } = req.body;

    const testimonial = new Testimonial({
        name,
        role,
        message,
        image,
        rating,
        highlight: !!highlight
    });

    const createdTestimonial = await testimonial.save();
    res.status(201).json(createdTestimonial);
});

// @desc    Delete a testimonial
// @route   DELETE /api/testimonials/:id
// @access  Private/Admin
const deleteTestimonial = asyncHandler(async (req, res) => {
    const testimonial = await Testimonial.findById(req.params.id);

    if (testimonial) {
        await testimonial.deleteOne();
        res.json({ message: 'Testimonial removed' });
    } else {
        res.status(404);
        throw new Error('Testimonial not found');
    }
});

// @desc    Update a testimonial (full name, position, image, comment, normal/highlight)
// @route   PUT /api/testimonials/:id
// @access  Private/Admin
const updateTestimonial = asyncHandler(async (req, res) => {
    const { name, role, message, image, rating, highlight } = req.body;

    const testimonial = await Testimonial.findById(req.params.id);

    if (testimonial) {
        testimonial.name = name || testimonial.name;
        testimonial.role = role || testimonial.role;
        testimonial.message = message || testimonial.message;
        testimonial.image = image !== undefined ? image : testimonial.image;
        testimonial.rating = rating !== undefined ? rating : testimonial.rating;
        if (highlight !== undefined) testimonial.highlight = !!highlight;

        const updatedTestimonial = await testimonial.save();
        res.json(updatedTestimonial);
    } else {
        res.status(404);
        throw new Error('Testimonial not found');
    }
});

module.exports = { getTestimonials, createTestimonial, deleteTestimonial, updateTestimonial };
