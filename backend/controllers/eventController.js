const asyncHandler = require('express-async-handler');
const Event = require('../models/Event');

// @desc    Fetch all events
// @route   GET /api/events
// @access  Public
const getEvents = asyncHandler(async (req, res) => {
    const events = await Event.find({});
    res.json(events.map(event => {
        const imagePath = event.image ? (event.image.startsWith('http') ? event.image : `${req.protocol}://${req.get('host')}${event.image.startsWith('/') ? '' : '/'}${event.image}`) : '';
        return {
            id: event._id,
            name: event.name,
            date: event.date,
            time: event.time,
            locationType: event.locationType,
            status: event.status,
            category: event.category,
            image: imagePath,
            description: event.description,
            deadline: event.deadline
        };
    }));
});

// @desc    Create an event
// @route   POST /api/events
// @access  Private/Admin
const createEvent = asyncHandler(async (req, res) => {
    const { name, description, date, time, locationType, image, category, status, deadline } = req.body;

    const event = new Event({
        name,
        description,
        date,
        time,
        locationType,
        image,
        category,
        status: status || 'upcoming',
        deadline
    });

    const createdEvent = await event.save();
    res.status(201).json(createdEvent);
});

// @desc    Delete an event
// @route   DELETE /api/events/:id
// @access  Private/Admin
const deleteEvent = asyncHandler(async (req, res) => {
    const event = await Event.findById(req.params.id);

    if (event) {
        await event.deleteOne();
        res.json({ message: 'Event removed' });
    } else {
        res.status(404);
        throw new Error('Event not found');
    }
});

// @desc    Update an event
// @route   PUT /api/events/:id
// @access  Private/Admin
const updateEvent = asyncHandler(async (req, res) => {
    const { name, description, date, time, locationType, image, category, status, deadline } = req.body;

    const event = await Event.findById(req.params.id);

    if (event) {
        event.name = name || event.name;
        event.description = description || event.description;
        event.date = date || event.date;
        event.time = time || event.time;
        event.locationType = locationType || event.locationType;
        event.image = image || event.image;
        event.category = category || event.category;
        event.status = status || event.status;
        event.deadline = deadline || event.deadline;

        const updatedEvent = await event.save();
        res.json(updatedEvent);
    } else {
        res.status(404);
        throw new Error('Event not found');
    }
});

module.exports = { getEvents, createEvent, deleteEvent, updateEvent };
