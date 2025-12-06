const bcrypt = require('bcryptjs');

const users = [
    {
        firstName: "Abel",
        lastName: "Mekonnen",
        email: "abel.mekonnen@example.com",
        username: "abel123",
        password: "123456", // Will be hashed in seeder
        role: "student",
        phoneNumber: "0989054767",
        educationLevel: "university",
        profile: {
            bio: "Passionate about front-end development and lifelong learning.",
            skills: ["HTML", "CSS"],
            photoUrl: ""
        }
    },
    {
        firstName: "Muluken",
        lastName: "Kassaw",
        email: "muluken.kassaw@example.com",
        username: "muluken",
        password: "1234567",
        role: "student",
        phoneNumber: "0989054767",
        educationLevel: "university",
        profile: {
            bio: "Passionate about front-end development.",
            skills: ["React", "Node.js"],
            photoUrl: ""
        }
    },
    {
        firstName: "Abebe",
        lastName: "Kebede",
        email: "admin@example.com",
        username: "admin",
        password: "admin",
        role: "admin",
        phoneNumber: "0989054767",
        educationLevel: "university",
        profile: {}
    },
    {
        firstName: "Nahom",
        lastName: "Weldemedhn",
        email: "instructor@example.com",
        username: "instructor",
        password: "instructor",
        role: "instructor",
        phoneNumber: "0989054767",
        educationLevel: "university",
        profile: {}
    }
];

module.exports = users;
