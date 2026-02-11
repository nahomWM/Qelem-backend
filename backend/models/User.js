const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
        },
        email: {
            type: String,
            required: true,
            unique: true,
        },
        password: {
            type: String,
            required: true,
        },
        role: {
            type: String,
            enum: ['student', 'instructor', 'admin'],
            default: 'student',
        },
        firstName: {
            type: String,
            required: true,
        },
        lastName: {
            type: String,
            required: true,
        },
        phoneNumber: {
            type: String,
            required: true,
        },
        educationLevel: {
            type: String,
            required: true,
        },
        country: {
            type: String,
        },
        city: {
            type: String,
        },
        gender: {
            type: String,
            enum: ['male', 'female'],
        },
        profile: {
            bio: String,
            skills: [String],
            photoUrl: String,
            linkedin: String,
            github: String,
        },
        status: {
            type: String,
            enum: ['pending', 'active', 'blocked'],
            default: 'pending',
        },
        photo: {
            type: String,
        },
        verificationDocuments: [String], // URLs to uploaded verification documents
    },
    {
        timestamps: true,
    }
);

userSchema.methods.matchPassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword, this.password);
};

userSchema.pre('save', function (next) {
    if (!this.isModified('password')) {
        return next();
    }

    bcrypt.genSalt(10, (err, salt) => {
        if (err) return next(err);
        bcrypt.hash(this.password, salt, (err, hash) => {
            if (err) return next(err);
            this.password = hash;
            next();
        });
    });
});

const User = mongoose.model('User', userSchema);

module.exports = User;
