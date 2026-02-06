const express = require('express');
const router = express.Router();
const { protect, admin } = require('../middleware/authMiddleware');
const { upload } = require('../utils/cloudinaryConfig');

// @desc    Upload single file (generic)
// @route   POST /api/upload/single
// @access  Private
router.post('/single', protect, upload.single('file'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        res.status(200).json({
            message: 'File uploaded successfully',
            filename: req.file.filename,
            path: req.file.path, // This is the Cloudinary URL
            size: req.file.size
        });
    } catch (error) {
        res.status(500).json({ message: 'Error uploading file', error: error.message });
    }
});

// @desc    Upload multiple files (generic)
// @route   POST /api/upload/multiple
// @access  Private
router.post('/multiple', protect, upload.array('files', 10), (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({ message: 'No files uploaded' });
        }
        const files = req.files.map(file => ({
            filename: file.filename,
            path: file.path, // This is the Cloudinary URL
            size: file.size
        }));
        res.status(200).json({
            message: 'Files uploaded successfully',
            files: files
        });
    } catch (error) {
        res.status(500).json({ message: 'Error uploading files', error: error.message });
    }
});

// @desc    Upload receipt image
// @route   POST /api/upload/receipt
// @access  Private
router.post('/receipt', protect, upload.single('receipt'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        res.status(200).json({
            message: 'Receipt uploaded successfully',
            filename: req.file.filename,
            path: req.file.path,
            size: req.file.size
        });
    } catch (error) {
        res.status(500).json({ message: 'Error uploading receipt', error: error.message });
    }
});

// @desc    Upload profile picture
// @route   POST /api/upload/profile-picture
// @access  Private
router.post('/profile-picture', protect, upload.single('profilePicture'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        res.status(200).json({
            message: 'Profile picture uploaded successfully',
            path: req.file.path
        });
    } catch (error) {
        res.status(500).json({ message: 'Error uploading profile picture', error: error.message });
    }
});

// @desc    Upload course video
// @route   POST /api/upload/course-video
// @access  Private/Instructor
router.post('/course-video', protect, upload.single('courseVideo'), (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        res.status(200).json({
            message: 'Video uploaded successfully',
            path: req.file.path
        });
    } catch (error) {
        res.status(500).json({ message: 'Error uploading video', error: error.message });
    }
});

// @desc    Delete file from Cloudinary (Placeholder - usually handled via Cloudinary API)
// @route   DELETE /api/upload/:publicId
// @access  Private/Admin
router.delete('/:publicId', protect, admin, async (req, res) => {
    try {
        const { publicId } = req.params;
        const { cloudinary } = require('../utils/cloudinaryConfig');
        await cloudinary.uploader.destroy(publicId);
        res.status(200).json({ message: 'File deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error deleting file', error: error.message });
    }
});

module.exports = router;
