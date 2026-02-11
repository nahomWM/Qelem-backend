const express = require('express');
const router = express.Router();
// I need to check server.js first before modifying this file.
// But I can add the import here
const { getContacts, createContact, updateContact, deleteContact, submitContactForm } = require('../controllers/contactController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/', getContacts);
router.post('/', submitContactForm); // Public endpoint for POST /api/contact
router.post('/message', submitContactForm); // Legacy public endpoint
router.post('/admin', protect, admin, createContact); // Admin endpoint moved to /admin
router.put('/:id', protect, admin, updateContact);
router.delete('/:id', protect, admin, deleteContact);

module.exports = router;
