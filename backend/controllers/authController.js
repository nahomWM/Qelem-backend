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

    console.log('User found:', user ? 'Yes' : 'No'); // Debug log

    if (user && (await user.matchPassword(password))) {
        res.json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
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
        firstName,
        lastName,
        phoneNumber,
        educationLevel,
        role, // Optional, defaults to student
    } = req.body;

    const userExists = await User.findOne({ $or: [{ email }, { username }] });///check same username also

    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    const user = await User.create({
        username,
        email,
        password,
        firstName,
        lastName,
        phoneNumber,
        educationLevel,
        role,
    });

    if (user) {
        res.status(201).json({
            _id: user._id,
            username: user.username,
            email: user.email,
            role: user.role,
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
