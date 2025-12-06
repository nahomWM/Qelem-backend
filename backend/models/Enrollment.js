const mongoose = require('mongoose');

const enrollmentSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        course: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Course',
        },
        enrolledDate: {
            type: Date,
            default: Date.now,
        },
        overallProgress: {
            type: Number,
            default: 0,
        },
        completedTopics: [
            {
                type: mongoose.Schema.Types.ObjectId, // ID of the topic from the Course model
            },
        ],
        certification: {
            issued: { type: Boolean, default: false },
            issueDate: { type: Date },
            certificateId: { type: String },
        },
        status: {
            type: String,
            enum: ['active', 'completed', 'dropped'],
            default: 'active',
        },
    },
    {
        timestamps: true,
    }
);

const Enrollment = mongoose.model('Enrollment', enrollmentSchema);

module.exports = Enrollment;
