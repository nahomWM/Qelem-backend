const asyncHandler = require('express-async-handler');
const FAQ = require('../models/FAQ');

// @desc    Fetch all FAQs
// @route   GET /api/faqs
// @access  Public
const getFAQs = asyncHandler(async (req, res) => {
    const faqs = await FAQ.find({});
    res.json(faqs);
});

// @desc    Create an FAQ
// @route   POST /api/admin/faqs
// @access  Private/Admin
const createFAQ = asyncHandler(async (req, res) => {
    const { question, answer, category } = req.body;

    const faq = new FAQ({
        question,
        answer,
        category
    });

    const createdFAQ = await faq.save();
    res.status(201).json(createdFAQ);
});

// @desc    Update an FAQ
// @route   PUT /api/admin/faqs/:id
// @access  Private/Admin
const updateFAQ = asyncHandler(async (req, res) => {
    const { question, answer, category } = req.body;

    const faq = await FAQ.findById(req.params.id);

    if (faq) {
        faq.question = question || faq.question;
        faq.answer = answer || faq.answer;
        faq.category = category || faq.category;

        const updatedFAQ = await faq.save();
        res.json(updatedFAQ);
    } else {
        res.status(404);
        throw new Error('FAQ not found');
    }
});

// @desc    Delete an FAQ
// @route   DELETE /api/admin/faqs/:id
// @access  Private/Admin
const deleteFAQ = asyncHandler(async (req, res) => {
    const faq = await FAQ.findById(req.params.id);

    if (faq) {
        await faq.deleteOne();
        res.json({ message: 'FAQ removed' });
    } else {
        res.status(404);
        throw new Error('FAQ not found');
    }
});

module.exports = { getFAQs, createFAQ, updateFAQ, deleteFAQ };
