const asyncHandler = require('express-async-handler');
const Contact = require('../models/Contact');

// @desc    Fetch all contacts
// @route   GET /api/contacts
// @access  Public
const getContacts = asyncHandler(async (req, res) => {
    const contacts = await Contact.find({});
    res.json(contacts);
});

// @desc    Create a contact
// @route   POST /api/admin/contacts
// @access  Private/Admin
const createContact = asyncHandler(async (req, res) => {
    const { type, value } = req.body;

    const contact = new Contact({
        type,
        value
    });

    const createdContact = await contact.save();
    res.status(201).json(createdContact);
});

// @desc    Update a contact
// @route   PUT /api/admin/contacts/:id
// @access  Private/Admin
const updateContact = asyncHandler(async (req, res) => {
    const { type, value } = req.body;

    const contact = await Contact.findById(req.params.id);

    if (contact) {
        contact.type = type || contact.type;
        contact.value = value || contact.value;

        const updatedContact = await contact.save();
        res.json(updatedContact);
    } else {
        res.status(404);
        throw new Error('Contact not found');
    }
});

// @desc    Delete a contact
// @route   DELETE /api/admin/contacts/:id
// @access  Private/Admin
const deleteContact = asyncHandler(async (req, res) => {
    const contact = await Contact.findById(req.params.id);

    if (contact) {
        await contact.deleteOne();
        res.json({ message: 'Contact removed' });
    } else {
        res.status(404);
        throw new Error('Contact not found');
    }
});

// @desc    Submit contact form
// @route   POST /api/contact
// @access  Public
const submitContactForm = asyncHandler(async (req, res) => {
    const { name, email, subject, message } = req.body;

    // Save to DB (assuming we want to persist it)
    // We need a model for this. Let's create one on the fly or repurpose?
    // User said "send the contact to the email or the DB".
    // I will use a new model `ContactMessage` but I haven't created it yet. 
    // I will write the controller assuming it exists, then create it.

    // For now, let's just create a generic object if model doesn't exist, but that won't work with Mongoose.
    // I'll create the model in the next step.

    // Using require inside to avoid error if file not created yet, but I will create it immediately.
    const ContactMessage = require('../models/ContactMessage');

    const contactMessage = await ContactMessage.create({
        name,
        email,
        subject,
        message
    });

    res.status(201).json({ message: 'Message sent successfully' });
});

module.exports = { getContacts, createContact, updateContact, deleteContact, submitContactForm };
