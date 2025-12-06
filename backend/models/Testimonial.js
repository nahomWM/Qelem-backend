const mongoose = require('mongoose');

const testimonialSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        role: { type: String, required: true }, // e.g., "Student", "Graduate"
        message: { type: String, required: true },
        image: { type: String },
        rating: { type: Number, default: 5 }
    },
    { timestamps: true }
);

const Testimonial = mongoose.model('Testimonial', testimonialSchema);
module.exports = Testimonial;
