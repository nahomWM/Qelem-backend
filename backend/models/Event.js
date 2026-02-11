const mongoose = require('mongoose');

const eventSchema = mongoose.Schema(
    {
        name: { type: String, required: true },
        description: { type: String, required: true },
        date: { type: Date, required: true },
        time: { type: String },
        locationType: { type: String, required: true }, // online | onsite
        image: { type: String },
        category: { type: String },
        status: { type: String, enum: ['upcoming', 'past'], default: 'upcoming' },
        deadline: { type: Date }
    },
    { timestamps: true }
);

const Event = mongoose.model('Event', eventSchema);
module.exports = Event;
