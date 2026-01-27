const asyncHandler = require('express-async-handler');
const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const authUser = asyncHandler(async (req, res) => {
    const { username, password } = req.body;

    console.log('Login attempt:', { username, password }); // Debug log

    const user = await User.findOne({ username });

    if (user && (await user.matchPassword(password))) {
        if (user.status !== 'active' && user.role !== 'admin') {
            res.status(401);
            throw new Error('Account is pending approval or blocked');
        }
        res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            fullName: `${user.firstName} ${user.lastName}`,
            token: generateToken(user._id),
        });
    } else {
        console.log('Password match failed or user not found'); // Debug log
        res.status(401);
        throw new Error('Invalid username or password');
    }
});

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = asyncHandler(async (req, res) => {
    const {
        username,
        email,
        password,
        fullName,
        phoneNumber,
        educationLevel,
        role, // Optional, defaults to student
        courseId, // For student registration
        receipt, // Receipt image path/URL
    } = req.body;

    const userExists = await User.findOne({ $or: [{ email }, { username }] });

    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    // Split fullName if needed, or just store it
    const nameParts = fullName ? fullName.split(' ') : ['', ''];
    const firstName = nameParts[0];
    const lastName = nameParts.slice(1).join(' ') || ' ';

    const user = await User.create({
        username,
        email,
        password,
        firstName,
        lastName,
        phoneNumber,
        educationLevel,
        role: role || 'student',
        status: role === 'admin' ? 'active' : 'pending',
    });

    if (user) {
        // If student, create a pending payment record
        if (user.role === 'student' && courseId) {
            const Payment = require('../models/Payment');
            await Payment.create({
                user: user._id,
                course: courseId,
                amount: 0, // Should be set based on course price or plan
                method: 'bank',
                status: 'pending',
                receiptImage: receipt,
                monthPaidFor: 'Month 1',
            });
        }

        res.status(201).json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
            fullName: `${user.firstName} ${user.lastName}`,
            token: generateToken(user._id),
        });
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

module.exports = {
    authUser,
    registerUser,
};
