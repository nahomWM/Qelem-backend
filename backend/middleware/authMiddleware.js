const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');

const protect = asyncHandler(async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            token = req.headers.authorization.split(' ')[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            console.log('Token decoded:', decoded); // Debug log

            req.user = await User.findById(decoded.id).select('-password');
            console.log('User found in middleware:', req.user ? req.user._id : 'No'); // Debug log

            if (!req.user) {
                res.status(401);
                throw new Error('User not found');
            }

            if (req.user.status !== 'active' && req.user.role !== 'admin') {
                res.status(401);
                throw new Error('Account is pending approval or blocked');
            }

            next();
        } catch (error) {
            console.error('Auth middleware error:', error.message); // Debug log
            res.status(401);
            throw new Error('Not authorized, token failed');
        }
    }

    if (!token) {
        res.status(401);
        throw new Error('Not authorized, no token');
    }
});

const admin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next();
    } else {
        res.status(401);
        throw new Error('Not authorized as an admin');
    }
};

const instructor = (req, res, next) => {
    if (req.user && (req.user.role === 'instructor' || req.user.role === 'admin')) {
        next();
    } else {
        res.status(401);
        throw new Error('Not authorized as an instructor');
    }
};

module.exports = { protect, admin, instructor };
