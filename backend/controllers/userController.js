const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

const getUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            firstName: user.firstName,
            lastName: user.lastName,
            phoneNumber: user.phoneNumber,
            educationLevel: user.educationLevel,
            profile: user.profile,
            verificationDocuments: user.verificationDocuments,
            createdAt: user.createdAt,
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});


const updateUserProfile = asyncHandler(async (req, res) => {
    const user = await User.findById(req.user._id);

    if (user) {
        user.firstName = req.body.firstName || user.firstName;
        user.lastName = req.body.lastName || user.lastName;
        user.phoneNumber = req.body.phoneNumber || user.phoneNumber;
        user.educationLevel = req.body.educationLevel || user.educationLevel;

        if (req.body.password) {
            user.password = req.body.password;
        }

        if (req.body.profile) {
            user.profile = { ...user.profile, ...req.body.profile };
        }

        if (req.body.verificationDocuments) {
            user.verificationDocuments = req.body.verificationDocuments;
        }

        const updatedUser = await user.save();

        res.json({
            _id: updatedUser._id,
            username: updatedUser.username,
            email: updatedUser.email,
            role: updatedUser.role,
            firstName: updatedUser.firstName,
            lastName: updatedUser.lastName,
            phoneNumber: updatedUser.phoneNumber,
            educationLevel: updatedUser.educationLevel,
            profile: updatedUser.profile,
            verificationDocuments: updatedUser.verificationDocuments,
            token: generateToken(updatedUser._id),
        });
    } else {
        res.status(404);
        throw new Error('User not found');
    }
});


const getUsers = asyncHandler(async (req, res) => {
    const users = await User.find({});
    res.json(users);
});

module.exports = {
    getUserProfile,
    updateUserProfile,
    getUsers,
};
