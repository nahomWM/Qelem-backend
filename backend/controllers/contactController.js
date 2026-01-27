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

module.exports = { getContacts, createContact, updateContact, deleteContact };
