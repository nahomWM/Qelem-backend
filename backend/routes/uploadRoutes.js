const express = require('express');
const router = express.Router();
const createUploadMiddleware = require('../middleware/uploadMiddleware');
const path = require('path');
const fs = require('fs');

// Configure upload middlewares
const receiptUpload = createUploadMiddleware('receipts', /jpeg|jpg|png|pdf/);
const profileUpload = createUploadMiddleware('profile-pictures', /jpeg|jpg|png/);
const courseThumbnailUpload = createUploadMiddleware('course-thumbnails', /jpeg|jpg|png/);
const courseVideoUpload = createUploadMiddleware('course-videos', /mp4|mkv|webm|avi|mov/, 500 * 1024 * 1024); // 500MB
const courseResourceUpload = createUploadMiddleware('course-resources', /pdf|doc|docx|ppt|pptx|zip|rar/, 50 * 1024 * 1024); // 50MB
const verificationUpload = createUploadMiddleware('verification-documents', /pdf|doc|docx|jpg|png/, 10 * 1024 * 1024); // 10MB

// Helper function for upload response
const handleUpload = (req, res, subDir) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }

        // Return the file path/URL
        const fileUrl = `/uploads/${subDir}/${req.file.filename}`;

        res.status(200).json({
            message: 'File uploaded successfully',
            filename: req.file.filename,
            path: fileUrl,
            size: req.file.size
        });
    } catch (error) {
        res.status(500).json({ message: 'Error uploading file', error: error.message });
    }
};

// @desc    Upload receipt image
// @route   POST /api/upload/receipt
// @access  Private
router.post('/receipt', receiptUpload.single('receipt'), (req, res) => handleUpload(req, res, 'receipts'));

// @desc    Upload profile picture
// @route   POST /api/upload/profile-picture
// @access  Private
router.post('/profile-picture', profileUpload.single('profilePicture'), (req, res) => handleUpload(req, res, 'profile-pictures'));

// @desc    Upload course thumbnail
// @route   POST /api/upload/course-thumbnail
// @access  Private
router.post('/course-thumbnail', courseThumbnailUpload.single('courseThumbnail'), (req, res) => handleUpload(req, res, 'course-thumbnails'));

// @desc    Upload course video
// @route   POST /api/upload/course-video
// @access  Private
router.post('/course-video', courseVideoUpload.single('courseVideo'), (req, res) => handleUpload(req, res, 'course-videos'));

// @desc    Upload course resource
// @route   POST /api/upload/course-resource
// @access  Private
router.post('/course-resource', courseResourceUpload.single('courseResource'), (req, res) => handleUpload(req, res, 'course-resources'));

// @desc    Upload verification document
// @route   POST /api/upload/verification-document
// @access  Private
router.post('/verification-document', verificationUpload.single('verificationDocument'), (req, res) => handleUpload(req, res, 'verification-documents'));


// @desc    Get/Serve file
// @route   GET /api/upload/:type/:filename
// @access  Private (should check if user has access)
router.get('/:type/:filename', (req, res) => {
    try {
        const { type, filename } = req.params;
        const allowedTypes = ['receipts', 'profile-pictures', 'course-thumbnails', 'course-videos', 'course-resources', 'verification-documents'];

        if (!allowedTypes.includes(type)) {
            return res.status(400).json({ message: 'Invalid file type' });
        }

        const filepath = path.join(__dirname, `../uploads/${type}`, filename);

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

// @desc    Delete file
// @route   DELETE /api/upload/:type/:filename
// @access  Private/Admin
router.delete('/:type/:filename', (req, res) => {
    try {
        const { type, filename } = req.params;
        const allowedTypes = ['receipts', 'profile-pictures', 'course-thumbnails', 'course-videos', 'course-resources', 'verification-documents'];

        if (!allowedTypes.includes(type)) {
            return res.status(400).json({ message: 'Invalid file type' });
        }

        const filepath = path.join(__dirname, `../uploads/${type}`, filename);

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
