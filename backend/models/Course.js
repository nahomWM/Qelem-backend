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
    quizzes: [{
        title: { type: String },
        questions: [{
            question: { type: String },
            options: [String],
            correctAnswer: { type: String },
        }]
    }],
    projects: [{
        title: { type: String },
        description: { type: String },
        deadline: { type: Date },
    }],
    text: { type: String }, // Lesson text content
});

const termSchema = mongoose.Schema({
    title: { type: String, required: true },
    termNumber: { type: Number },
    startDate: { type: Date },
    endDate: { type: Date },
    status: { type: String, enum: ['locked', 'unlocked'], default: 'locked' },
    unlockReason: { type: String, enum: ['payment_pending', 'date_not_reached', 'none'], default: 'none' },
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
        shortDescription: {
            type: String,
        },
        fullDescription: {
            type: String,
        },
        category: {
            type: String,
        },
        courseOutline: {
            type: String,
        },
        skills: [String],
        level: {
            type: String,
            enum: ['beginner', 'intermediate', 'advanced'],
            default: 'beginner',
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
        introVideo: {
            type: String, // URL or path to course intro video
        },
        wasPrice: {
            type: Number,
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
