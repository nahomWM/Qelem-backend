const mongoose = require('mongoose');

const courseRevisionSchema = mongoose.Schema(
    {
        courseId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Course',
            required: true,
        },
        instructorId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
        },
        changes: {
            type: mongoose.Schema.Types.Mixed,
            required: true,
        },
        status: {
            type: String,
            enum: ['pending', 'approved', 'rejected'],
            default: 'pending',
        },
        rejectionReason: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

const CourseRevision = mongoose.model('CourseRevision', courseRevisionSchema);

module.exports = CourseRevision;
