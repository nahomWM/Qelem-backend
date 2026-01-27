const mongoose = require('mongoose');

const paymentSchema = mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'User',
        },
        course: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: 'Course',
        },
        amount: {
            type: Number,
            required: true,
        },
        date: {
            type: Date,
            default: Date.now,
        },
        method: {
            type: String,
            enum: ['chapa', 'bank'],
            required: true,
        },
        bankName: {
            type: String,
        },
        bankCode: {
            type: String,
        },
        plan: {
            type: String,
            enum: ['all', 'one month'],
        },
        status: {
            type: String,
            enum: ['pending', 'paid', 'failed', 'overdue', 'rejected'],
            default: 'pending',
        },
        receiptImage: {
            type: String, // URL or path to the uploaded receipt image
        },
        monthPaidFor: {
            type: String, // e.g., "Month 1", "Full Payment"
        },
        verifiedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User', // Admin who verified the payment
        },
        verifiedAt: {
            type: Date,
        },
        notes: {
            type: String, // Admin notes about the payment
        },
    },
    {
        timestamps: true,
    }
);

const Payment = mongoose.model('Payment', paymentSchema);

module.exports = Payment;
