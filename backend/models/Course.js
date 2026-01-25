const mongoose = require('mongoose');

const topicSchema = mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String },
    videoUrl: { type: String }, // URL to the uploaded video
    resources: [{
        title: { type: String },
        url: { type: String },
        type: { type: String } // e.g., 'pdf', 'zip'
    }],
    completed: { type: Boolean, default: false }, // For tracking in enrollment, but defined here for structure
});

const termSchema = mongoose.Schema({
    title: { type: String, required: true },
    topics: [topicSchema],
});

const projectSchema = mongoose.Schema({
    term: { type: String }, // e.g., "Term 1"
    name: { type: String, required: true },
    description: { type: String },
    project_detail: { type: String },
    status: { type: String, enum: ['planned', 'in_progress', 'completed'], default: 'planned' },
    skills: [String],
    deadline: { type: Date }
});

const courseSchema = mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
        },
        slug: {
            type: String,
            required: true,
            unique: true,
        },
        description: {
            type: String,
            required: true,
        },
        instructor: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        price: {
            type: Number,
            required: true,
        },
        durationMonths: {
            type: Number,
            required: true,
        },
        terms: [termSchema],
        projects: [projectSchema],
        status: {
            type: String,
            enum: ['draft', 'pending', 'approved', 'rejected'],
            default: 'approved', // Default to approved for backward compatibility
        },
        rejectionReason: {
            type: String,
        },
        publishedAt: {
            type: Date,
        },
        image: {
            type: String, // URL or path to course image
        },
        courseType: {
            type: String,
            enum: ['online', 'onsite', 'hybrid'],
            default: 'online',
        },
        certification: {
            type: String, // e.g. "Yes", "No", or certificate name
            default: 'No',
        },
    },
    {
        timestamps: true,
    }
);

const Course = mongoose.model('Course', courseSchema);

module.exports = Course;
