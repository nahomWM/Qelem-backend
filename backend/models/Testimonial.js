const mongoose = require('mongoose');

const testimonialSchema = mongoose.Schema(
    {
        name: { type: String, required: true },       // full name
        role: { type: String, required: true },       // position
        message: { type: String, required: true },    // comment
        image: { type: String },
        rating: { type: Number, default: 5 },
        highlight: { type: Boolean, default: false }  // normal or highlight
    },
    { timestamps: true }
);

const Testimonial = mongoose.model('Testimonial', testimonialSchema);
module.exports = Testimonial;
