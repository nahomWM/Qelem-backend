const express = require('express');
const router = express.Router();
const upload = require('../middleware/uploadMiddleware');
const path = require('path');
const fs = require('fs');

// @desc    Upload receipt image
// @route   POST /api/upload/receipt
// @access  Private
router.post('/receipt', upload.single('receipt'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        // Return the file path/URL
        const fileUrl = `/uploads/receipts/${req.file.filename}`;

        res.status(200).json({
            message: 'File uploaded successfully',
            filename: req.file.filename,
            path: fileUrl,
            size: req.file.size
        });
    } catch (error) {
        res.status(500).json({ message: 'Error uploading file', error: error.message });
    }
});

// @desc    Get/Serve receipt image
// @route   GET /api/upload/receipt/:filename
// @access  Private (should check if user has access to this receipt)
router.get('/receipt/:filename', (req, res) => {
    try {
        const filename = req.params.filename;
        const filepath = path.join(__dirname, '../uploads/receipts', filename);

        // Check if file exists
        if (!fs.existsSync(filepath)) {
            return res.status(404).json({ message: 'File not found' });
        }

        // Send file
        res.sendFile(filepath);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving file', error: error.message });
    }
});

// @desc    Delete receipt image
// @route   DELETE /api/upload/receipt/:filename
// @access  Private/Admin
router.delete('/receipt/:filename', (req, res) => {
    try {
        const filename = req.params.filename;
        const filepath = path.join(__dirname, '../uploads/receipts', filename);

        // Check if file exists
        if (!fs.existsSync(filepath)) {
            return res.status(404).json({ message: 'File not found' });
        }

        // Delete file
        fs.unlinkSync(filepath);

        res.status(200).json({ message: 'File deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting file', error: error.message });
    }
});

module.exports = router;
