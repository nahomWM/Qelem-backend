const User = require('../models/User');

const seedAdmin = async () => {
    try {
        const adminExists = await User.findOne({ role: 'admin' });

        if (!adminExists) {
            console.log('No admin found. Seeding from environment variables...');

            const email = process.env.ADMIN_EMAIL || 'admin@qelemtech.com';
            const username = process.env.ADMIN_USERNAME || 'admin';
            const password = process.env.ADMIN_PASSWORD || 'password123';

            await User.create({
                username,
                email,
                password,
                firstName: 'System',
                lastName: 'Admin',
                phoneNumber: '0900000000',
                educationLevel: 'System',
                role: 'admin',
                status: 'active'
            });

            console.log('✅ Admin user seeded successfully!');
        } else {
            // Admin exists, database is the source of truth
            console.log('ℹ️ Admin user already exists in database.');
        }
    } catch (error) {
        console.error('❌ Error seeding admin:', error.message);
    }
};

module.exports = seedAdmin;
