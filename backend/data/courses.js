const courses = [
    {
        title: "Intro to Web Development",
        slug: "intro-to-web-development",
        description: "Learn the basics of creating websites from scratch. This course covers HTML, CSS, and JavaScript to help you build and style interactive web pages. Perfect for beginners starting their journey in tech.",
        price: 500,
        durationMonths: 3,
        image: "/uploads/course-images/intro.jpg",
        status: "approved",
        terms: [
            {
                title: "Term 1: HTML and CSS",
                topics: [
                    {
                        title: "HTML Basics",
                        description: "Introduction to HTML",
                        videoUrl: "https://www.youtube.com/watch?v=r30yv2vSqNs"
                    }
                ]
            }
        ],
        projects: []
    },
    {
        title: "Frontend Web Development",
        slug: "frontend-web-development",
        description: "Learn the basics of creating websites from scratch. This course covers HTML, CSS, and JavaScript to help you build and style interactive web pages. Perfect for beginners starting their journey in tech.",
        price: 500,
        durationMonths: 3,
        image: "/uploads/course-images/frontend.jpg",
        status: "approved",
        terms: [
            {
                title: "Term 1: HTML",
                topics: [
                    {
                        title: "HTML Basics",
                        description: "1.1 What is HTML?",
                        videoUrl: "https://www.youtube.com/watch?v=r30yv2vSqNs",
                        resources: []
                    },
                    {
                        title: "Formatting",
                        description: "2.1 Text Formatting",
                        videoUrl: "https://www.youtube.com/watch?v=8Ac2MlI8oNk",
                        resources: []
                    }
                ]
            },
            {
                title: "Term 2: CSS",
                topics: [
                    {
                        title: "CSS Basics",
                        description: "1.1 What is CSS?",
                        videoUrl: "https://www.youtube.com/watch?v=J0f7VbhWCEk",
                        resources: []
                    }
                ]
            }
        ],
        projects: [
            {
                term: "Term 1",
                name: "Food Delivery Website",
                description: "Build a responsive food delivery website using HTML, CSS, JS.",
                project_detail: "Focus on layout, UI structure, responsiveness.",
                status: "in_progress",
                skills: ["HTML", "CSS", "JavaScript"],
                deadline: new Date("2024-12-10")
            },
            {
                term: "Term 2",
                name: "E-commerce Website",
                description: "Create an e-commerce UI using HTML, CSS, JS.",
                project_detail: "Includes products, search bar, cart UI.",
                status: "in_progress",
                skills: ["HTML", "CSS", "JavaScript"],
                deadline: new Date("2024-12-10")
            }
        ]
    },
    {
        title: "Backend Web Development",
        slug: "backend-web-development",
        description: "Learn the basics of creating websites from scratch. This course covers HTML, CSS, and JavaScript to help you build and style interactive web pages. Perfect for beginners starting their journey in tech.",
        price: 500,
        durationMonths: 4,
        image: "/uploads/course-images/backend.jpg",
        status: "approved",
        terms: [
            {
                title: "Term 1: Node.js",
                topics: [
                    {
                        title: "Node.js Basics",
                        description: "1.1 What is Node.js?",
                        videoUrl: "",
                        resources: []
                    }
                ]
            }
        ],
        projects: [
            {
                term: "Term 2",
                name: "Food Delivery Backend API",
                description: "Build REST API for food delivery platform.",
                project_detail: "Includes authentication, products, orders.",
                status: "in_progress",
                skills: ["Node.js", "Express", "MongoDB"],
                deadline: new Date("2024-12-10")
            }
        ]
    },
    {
        title: "Fullstack Web Development",
        slug: "fullstack-web-development",
        description: "Learn the basics of creating websites from scratch. This course covers HTML, CSS, and JavaScript to help you build and style interactive web pages. Perfect for beginners starting their journey in tech.",
        price: 500,
        durationMonths: 7,
        image: "/uploads/course-images/fullstack.jpg",
        status: "approved",
        terms: [],
        projects: []
    }
];

module.exports = courses;
