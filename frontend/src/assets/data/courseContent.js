export const courses = [
  {
    id: "1",
    name: "Frontend Development",

    terms: [
      // ---------------- TERM 1 ----------------
      {
        id: 1,
        title: "HTML",
        term: "Term 1",
        topics: [
          {
            id: 1,
            title: "HTML Basics",
            subTopics: [
              {
                id: 1,
                subTitle: "1.1 What is HTML?",
                headerContent: "HTML (HyperText Markup Language)",
                videoUrl: "https://www.youtube.com/watch?v=r30yv2vSqNs",
                content: [
                  "HTML stands for <strong>HyperText Markup Language</strong>.",
                  "HyperText: Text containing links to other documents.",
                  "Markup Language: Uses tags to structure a webpage."
                ],
              },
              {
                id: 2,
                subTitle: "1.2 History of HTML",
                headerContent: "History of HTML",
                videoUrl: "https://www.youtube.com/watch?v=3PJSmjnVbsE",
                content: [
                  "Created by Tim Berners-Lee in 1991.",
                  "Originally used headings, paragraphs, links.",
                  "HTML5 added multimedia, semantic tags, form APIs."
                ],
              },
            ],
          },

          {
            id: 2,
            title: "Formatting",
            subTopics: [
              {
                id: 1,
                subTitle: "2.1 Text Formatting",
                headerContent: "HTML Formatting",
                videoUrl: "https://www.youtube.com/watch?v=8Ac2MlI8oNk",
                content: [
                  "<b>Bold</b>, <strong>Strong</strong>, <i>Italic</i>, <em>Emphasis</em>",
                  "<u>Underline</u>, <mark>Highlight</mark>"
                ],
              },
              {
                id: 2,
                subTitle: "2.2 More Formatting Tags",
                headerContent: "HTML Formatting Advanced",
                videoUrl: "https://www.youtube.com/watch?v=r30yv2vSqNs",
                content: [
                  "<sup>Superscript</sup>, <sub>Subscript</sub>",
                  "<br> – Line break",
                  "<hr> – Line separator"
                ],
              },
            ],
          },
        ],
      },

      // ---------------- TERM 2 ----------------
      {
        id: 2,
        title: "CSS",
        term: "Term 2",
        topics: [
          {
            id: 1,
            title: "CSS Basics",
            subTopics: [
              {
                id: 1,
                subTitle: "1.1 What is CSS?",
                headerContent: "CSS (Cascading Style Sheets)",
                videoUrl: "https://www.youtube.com/watch?v=J0f7VbhWCEk",
                content: [
                  "CSS styles HTML pages.",
                  "Used for layout, colors, fonts.",
                  "Essential for responsive design."
                ],
              },
              {
                id: 2,
                subTitle: "1.2 CSS History",
                headerContent: "History of CSS",
                videoUrl: "https://www.youtube.com/watch?v=IHVYiyy2PA0",
                content: [
                  "CSS introduced by W3C in 1996.",
                  "Modern CSS includes Flexbox, Grid, animations, variables."
                ],
              },
            ],
          },
        ],
      },
    ],

    // ---------------- PROJECTS ----------------
    projects: [
      {
        id: 1,
        term: "Term 1",
        name: "Food Delivery Website",
        description: "Build a responsive food delivery website using HTML, CSS, JS.",
        project_detail: "Focus on layout, UI structure, responsiveness.",
        status: "in_progress",
        skills: ["HTML", "CSS", "JavaScript"],
        deadline: "10/12/2024",
      },
      {
        id: 2,
        term: "Term 2",
        name: "E-commerce Website",
        description: "Create an e-commerce UI using HTML, CSS, JS.",
        project_detail: "Includes products, search bar, cart UI.",
        status: "in_progress",
        skills: ["HTML", "CSS", "JavaScript"],
        deadline: "10/12/2024",
      },
      {
        id: 3,
        term: "Term 6",
        name: "Advanced E-commerce Website",
        description: "Full advanced e-commerce UI.",
        project_detail: "Filtering, sorting, cart UI, responsiveness.",
        status: "completed",
        skills: ["React", "UI/UX", "Tailwind"],
        deadline: "10/12/2024",
      },
    ],
  },

  // **************************************************************
  //                        BACKEND SECTION
  // **************************************************************
  {
    id: "2",
    name: "Backend Development",

    terms: [
      {
        id: 1,
        title: "Node.js",
        term: "Term 1",
        topics: [
          {
            id: 1,
            title: "Node.js Basics",
            subTopics: [
              {
                id: 1,
                subTitle: "1.1 What is Node.js?",
                content: [
                  "Node.js is a JavaScript runtime built on Chrome’s V8 engine.",
                  "Used for backend development."
                ],
              },
              {
                id: 2,
                subTitle: "1.2 Why Node.js?",
                content: [
                  "Fast performance.",
                  "Non-blocking IO.",
                  "Perfect for REST APIs."
                ],
              },
            ],
          },
        ],
      },
    ],

    projects: [
      {
        id: 6,
        term: "Term 2",
        name: "Food Delivery Backend API",
        description: "Build REST API for food delivery platform.",
        project_detail: "Includes authentication, products, orders.",
        status: "in_progress",
        skills: ["Node.js", "Express", "MongoDB"],
        deadline: "10/12/2024",
      },
    ],
  },
];
