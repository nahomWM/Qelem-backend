const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const users = require('./data/users');
const courses = require('./data/courses');
const events = require('./data/events');
const testimonials = require('./data/testimonials');
const User = require('./models/User');
const Course = require('./models/Course');
const Enrollment = require('./models/Enrollment');
const Event = require('./models/Event');
const Testimonial = require('./models/Testimonial');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const importData = async () => {
    try {
        await Enrollment.deleteMany();
        await Course.deleteMany();
        await User.deleteMany();
        await Event.deleteMany();
        await Testimonial.deleteMany();

        // Create Users
        // We need to trigger pre-save hook for password hashing, so we use create() or loop
        // But User.create(array) DOES trigger middleware in Mongoose 5.x+
        // Let's verify or just map and create.

        const createdUsers = await User.create(users);

        const adminUser = createdUsers[2]._id; // Abebe
        const instructorUser = createdUsers[3]._id; // Nahom

        console.log('Users Imported!'.green.inverse);

        // Assign instructor to courses
        const sampleCourses = courses.map((course) => {
            return { ...course, instructor: instructorUser };
        });

        await Course.insertMany(sampleCourses);

        console.log('Courses Imported!'.green.inverse);

        await Event.insertMany(events);
        console.log('Events Imported!'.green.inverse);

        await Testimonial.insertMany(testimonials);
        console.log('Testimonials Imported!'.green.inverse);

        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

const destroyData = async () => {
    try {
        await Enrollment.deleteMany();
        await Course.deleteMany();
        await User.deleteMany();
        await Event.deleteMany();
        await Testimonial.deleteMany();

        console.log('Data Destroyed!'.red.inverse);
        process.exit();
    } catch (error) {
        console.error(`${error}`.red.inverse);
        process.exit(1);
    }
};

if (process.argv[2] === '-d') {
    destroyData();
} else {
    importData();
}
