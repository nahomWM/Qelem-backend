import { assets } from "./assets";

export const courses = {
  frontend: {
    id: "frontend",
    name: "Frontend Development",
    terms: [
      {
        id: 1,
        title: "HTML",
        term : "Term 1" ,
        topics: [
          {
            id: 1,
            title: "HTML Basics",
            subTopics: [
              {
                id: 1,
                subTitle: "1.1. What is HTML",
                headerContent: "HTML (HyperText Markup Language)",
                vedioUrl: "https://www.youtube.com/watch?v=r30yv2vSqNs&list=RDJ0f7VbhWCEk&index=3",
                content: [
                  "HTML stands for <strong>HyperText Markup Language</strong>. It is the standard markup language used to create the structure of web pages.",
                  "HyperText: Text with links (hyperlinks) to other documents.",
                  "Markup Language: Uses tags to describe elements in a document."
                ]
              },
              {
                id: 2,
                subTitle: "1.2. History of HTML",
                headerContent: "HTML (HyperText Markup Language)",
                vedioUrl: "https://www.youtube.com/watch?v=3PJSmjnVbsE&list=RDJ0f7VbhWCEk&index=4",
                content: [
                  "Created by Tim Berners-Lee in 1991.",
                  "First version: Simple tags for headers, paragraphs, and links.",
                  "Modern HTML5 supports multimedia, semantics, and forms."
                ]
              },
            ]
          },
          {
            id: 2,
            title: "Formating",
            subTopics: [
              {
                id: 3,
                subTitle: "1.1. What is HTML",
                headerContent: "HTML (HyperText Markup Language)",
                vedioUrl: "https://www.youtube.com/watch?v=8Ac2MlI8oNk&list=RDJ0f7VbhWCEk&index=2",
                content: [
                  "HTML stands for <strong>HyperText Markup Language</strong>. It is the standard markup language used to create the structure of web pages.",
                  "HyperText: Text with links (hyperlinks) to other documents.",
                  "Markup Language: Uses tags to describe elements in a document."
                ]
              },
              {
                id: 4,
                subTitle: "1.2. History of HTML",
                headerContent: "HTML (HyperText Markup Language)",
                vedioUrl: "https://www.youtube.com/watch?v=r30yv2vSqNs&list=RDJ0f7VbhWCEk&index=3",
                content: [
                  "Created by Tim Berners-Lee in 1991.",
                  "First version: Simple tags for headers, paragraphs, and links.",
                  "Modern HTML5 supports multimedia, semantics, and forms."
                ]
              },
            ]
          },
        ],

       
      },

      {
        id: 2,
        title: "CSS",
        term : "Term 2" ,
         topics: [
          {
            id: 1,
            title: "HTML Basics",
            subTopics: [
              {
                id: 1,
                subTitle: "1.1. What is HTML",
                headerContent: "HTML (HyperText Markup Language)",
                vedioUrl: "https://www.youtube.com/watch?v=J0f7VbhWCEk&list=RD6rhLcoYh1ts&index=4",
                content: [
                  "HTML stands for <strong>HyperText Markup Language</strong>. It is the standard markup language used to create the structure of web pages.",
                  "HyperText: Text with links (hyperlinks) to other documents.",
                  "Markup Language: Uses tags to describe elements in a document."
                ]
              },
              {
                id: 2,
                subTitle: "1.2. History of HTML",
               
                headerContent: "HTML (HyperText Markup Language)",
                vedioUrl: " https://www.youtube.com/watch?v=IHVYiyy2PA0&list=RDIHVYiyy2PA0&start_radio=1",
                content: [
                  "Created by Tim Berners-Lee in 1991.",
                  "First version: Simple tags for headers, paragraphs, and links.",
                  "Modern HTML5 supports multimedia, semantics, and forms."
                ]
              },
            ]
          },
        ]
      }
    ],
     projects: [
          {
            id: 1,
            term: "Term 1",
            name: "Food Delivery Website (Frontend Part)",
            description : "build frontend food delivery website using HTML, CSS and javascript",
            project_detail : "build frontend food delivery website using HTML, CSS and javascript",
            status: 'in_progress',
            skills: ['React', 'UI', 'Learning'],
            deadline : "10/12/2024",
          },
             {
            id: 2,
            term: "Term 2",
            name: "Ecomerce  Website (Frontend Part)",
            description : "build frontend food delivery website using HTML, CSS and javascript",
            project_detail : "build frontend food delivery website using HTML, CSS and javascript",
            status: 'in_progress',
            skills: ['React', 'UI', 'Learning'],
            deadline : "10/12/2024",
          },
           {
            id: 3,
            term: "Term 6",
            name: "Ecomerce  Website (Frontend Part)",
            description : "build frontend food delivery website using HTML, CSS and javascript",
            project_detail : "build frontend food delivery website using HTML, CSS and javascript",
            status: 'completed',
            skills: ['React', 'UI', 'Learning'],
            deadline : "10/12/2024",
          }
      ] 
  },

  backend: {
    id: "backend",
    name: "Backend Development",
    terms: [
      {
        id: 1,
        title: "Node Js",
        term : "Term 1" ,
        topics: [
          {
            id: 1,
            title: "Node Basics",
            subTopics: [
              "What is HTML?",
              "Basic Structure",
              "Common Tags",
              "Forms & Inputs"
            ]
          },
        ]
      }
    ],
     projects: [
          {
            id: 6,
            term: "Term 2",
            name: "Food Delivery Website (Frontend Part)",
            description : "build frontend food delivery website using HTML, CSS and javascript",
            project_detail : "build frontend food delivery website using HTML, CSS and javascript",
            status: 'in_progress',
            skills: ['React', 'UI', 'Learning'],
            deadline : "10/12/2024",
          }
      ] 
  }

}


// export const HTML = [
//   {
//     id: 1,
//     title: "Introduction to HTML",
//     learning_objective: [
//       "Understand what HTML is and its role in web development",
//       "Describe the basic structure of an HTML document.",
//       "Identify and write essential HTML tags",
//       "Understand how web browsers render HTML."
//     ],
//     subTopics: [
//       {
//         id: 1,
//         subTitle: "1.1. What is HTML",
//         headerContent: "HTML (HyperText Markup Language)",
//         vedioUrl: "https://www.youtube.com/watch?v=lBpapBz32h0&list=RDlBpapBz32h0&start_radio=1",
//         content: [
//           "HTML stands for <strong>HyperText Markup Language</strong>. It is the standard markup language used to create the structure of web pages.",
//           "HyperText: Text with links (hyperlinks) to other documents.",
//           "Markup Language: Uses tags to describe elements in a document."
//         ]
//       },
//       {
//         id: 2,
//         subTitle: "1.2. History of HTML",
//         content: [
//           "Created by Tim Berners-Lee in 1991.",
//           "First version: Simple tags for headers, paragraphs, and links.",
//           "Modern HTML5 supports multimedia, semantics, and forms."
//         ]
//       },
//       {
//         id: 3,
//         subTitle: "1.3. Importance of HTML in Web Development",
//         content: [
//           "It is the foundation of every website.",
//           "All websites start with HTML for structure before adding CSS (for style) and JavaScript (for behavior).",
//           "HTML ensures content is readable on all browsers and devices."
//         ]
//       },
//       {
//         id: 4,
//         subTitle: "1.4. Basic HTML Page Structure",
//         content: [
//           "Every HTML page follows this basic skeleton:",
//           `<!DOCTYPE html>
//             <html>
//               <head>
//                 <title>My First Page</title>
//               </head>
//               <body>
//                 <h1>Hello World</h1>
//               </body>
//             </html>`
//         ]
//       }
//     ],
//     quiz: [
//       {
//         question: "What does HTML stand for?",
//         options: [
//           "Hyperlink Text Managing Language",
//           "HyperText Markup Language",
//           "Home Tool Markup Language",
//           "Hyper Transfer Markup Logic"
//         ],
//         answer: "HyperText Markup Language"
//       },
//       {
//         question: "Which tag defines the document type?",
//         options: ["<html>", "<meta>", "<!DOCTYPE html>", "<body>"],
//         answer: "<!DOCTYPE html>"
//       },
//       {
//         question: "Which tag holds the content visible to users?",
//         options: ["<head>", "<meta>", "<body>", "<title>"],
//         answer: "<body>"
//       },
//       {
//         question: "What’s the purpose of the <title> tag?",
//         options: [
//           "It creates the largest heading",
//           "It displays content in the body",
//           "It defines the name shown on the browser tab",
//           "It links CSS to the page"
//         ],
//         answer: "It defines the name shown on the browser tab"
//       },
//       {
//         question: "Is HTML a programming language?",
//         options: [
//           "Yes, because it contains logic",
//           "No, it's a styling language",
//           "No, it's a markup language",
//           "Yes, because it runs in the browser"
//         ],
//         answer: "No, it's a markup language"
//       }
//     ]
//   },
//   {
//     id: 2,
//     title: "Text Formatting and Semantic Tags",
//     learning_objective: [
//       "Format text using basic HTML tags",
//       "Understand the importance of semantic HTML",
//       "Use semantic tags to create meaningful page structure",
//       "Differentiate between semantic and non-semantic tags"
//     ],
//     subTopics: [
//       {
//         id: 1,
//         subTitle: "2.1. Headings and Paragraphs",
//         content: [
//           "Use <h1> to <h6> for headings; <h1> is the largest.",
//           "Use <p> for blocks of text."
//         ]
//       },
//       {
//         id: 2,
//         subTitle: "2.2. Line Breaks and Horizontal Lines",
//         content: [
//           "<br>: Inserts a line break.",
//           "<hr>: Draws a horizontal line to separate sections."
//         ]
//       },
//       {
//         id: 3,
//         subTitle: "2.3. Text Styling Tags",
//         content: [
//           "<b>: Bold (non-semantic)",
//           "<strong>: Bold (semantic)",
//           "<i>: Italic (non-semantic)",
//           "<em>: Italic (semantic)",
//           "<u>: Underline"
//         ]
//       },
//       {
//         id: 4,
//         subTitle: "2.4. Semantic Tags",
//         content: [
//           "<article>: Independent content block",
//           "<section>: Thematic grouping of content",
//           "<aside>: Sidebar content",
//           "<main>: Main content area",
//           "<header>: Header section",
//           "<footer>: Footer section",
//           "<nav>: Navigation links"
//         ]
//       }
//     ],
//     quiz: [
//       {
//         question: "Which heading tag is the largest and most important?",
//         options: ["<h6>", "<h1>", "<h4>", "<title>"],
//         answer: "<h1>"
//       },
//       {
//         question: "Which tag is used for creating a paragraph?",
//         options: ["<p>", "<para>", "<text>", "<div>"],
//         answer: "<p>"
//       },
//       {
//         question: "What is the difference between <b> and <strong>?",
//         options: [
//           "<b> is stronger in size than <strong>",
//           "<strong> has no effect",
//           "<b> is non-semantic; <strong> adds meaning",
//           "<b> is a newer tag"
//         ],
//         answer: "<b> is non-semantic; <strong> adds meaning"
//       },
//       {
//         question: "Which tag represents a navigation section?",
//         options: ["<nav>", "<aside>", "<header>", "<main>"],
//         answer: "<nav>"
//       },
//       {
//         question: "Which of the following is a non-semantic tag?",
//         options: ["<section>", "<main>", "<div>", "<article>"],
//         answer: "<div>"
//       }
//     ]
//   },
//   {
//     id: 3,
//     title: "Links, Images, and Media",
//     learning_objective: [
//       "Create hyperlinks using the <a> tag",
//       "Understand the difference between absolute and relative URLs",
//       "Display images with alt text",
//       "Embed audio and video content into web pages"
//     ],
//     subTopics: [
//       {
//         id: 1,
//         subTitle: "3.1. Hyperlinks (<a>)",
//         content: [
//           "Use <a href=''> to create clickable links.",
//           "Use target='_blank' to open in a new tab."
//         ]
//       },
//       {
//         id: 2,
//         subTitle: "3.2. Absolute vs. Relative URLs",
//         content: [
//           "Absolute URLs: Full path to a resource (https://example.com).",
//           "Relative URLs: Path relative to current file (images/photo.jpg)."
//         ]
//       },
//       {
//         id: 3,
//         subTitle: "3.3. Images",
//         content: [
//           "<img src='file.jpg' alt='description'>: Displays images.",
//           "Always include alt for accessibility."
//         ]
//       },
//       {
//         id: 4,
//         subTitle: "3.4. Media Tags",
//         content: [
//           "<audio controls>: Embed audio files.",
//           "<video controls>: Embed video files."
//         ]
//       }
//     ],
//     quiz: [
//       {
        
//         question: "What does the href attribute in the <a> tag represent?",
//         options: [
//           "The size of the link",
//           "The style of the link",
//           "The destination of the hyperlink",
//           "The alternate text"
//         ],
//         answer: "The destination of the hyperlink"
//       },
//       {
        
//         question: "Which of the following is a relative URL?",
//         options: [
//           "https://example.com/page.html",
//           "http://localhost:3000/home",
//           "../images/logo.png",
//           "https://my-site.com/index"
//         ],
//         answer: "../images/logo.png"
//       },
//       {
//         question: "What is the purpose of the alt attribute in the <img> tag?",
//         options: [
//           "To set image alignment",
//           "To provide alternative text if the image cannot load",
//           "To change image size",
//           "To add a caption"
//         ],
//         answer: "To provide alternative text if the image cannot load"
//       },
//       {
//         question: "Which tag is used to embed a video?",
//         options: ["<vid>", "<movie>", "<video>", "<media>"],
//         answer: "<video>"
//       },
//       {
//         question: "What happens if the browser doesn't support the <audio> tag?",
//         options: [
//           "It skips the page",
//           "Nothing is shown",
//           "The text inside the <audio> tag is shown",
//           "An alert box is displayed"
//         ],
//         answer: "The text inside the <audio> tag is shown"
//       }
//     ]
//   },
//   {
//     id: 4,
//     title: "Lists and Tables",
//     learning_objective: [
//       "Create ordered, unordered, and description lists",
//       "Build tables using HTML table tags",
//       "Understand when to use lists vs. tables",
//       "Properly organize and present data on a webpage"
//     ],
//     subTopics: [
//       {
//         id: 1,
//         subTitle: "4.1. Ordered and Unordered Lists",
//         content: [
//           "<ol> and <ul>: Ordered and unordered lists.",
//           "<li>: Defines list items."
//         ]
//       },
//       {
//         id: 2,
//         subTitle: "4.2. Description Lists",
//         content: [
//           "<dl>: Description list container.",
//           "<dt>: Term name, <dd>: Description."
//         ]
//       },
//       {
//         id: 3,
//         subTitle: "4.3. Tables",
//         content: [
//           "Use <table>, <tr>, <th>, <td>, <thead>, <tbody>, <tfoot> for tables."
//         ]
//       }
//     ],
//     quiz: [
//       {
//         question: "Which tag is used to create a list where order matters?",
//         options: ["<ul>", "<ol>", "<li>", "<table>"],
//         answer: "<ol>"
//       },
//       {
//         question: "What does <li> stand for?",
//         options: ["Line Item", "List Inside", "List Item", "Link Item"],
//         answer: "List Item"
//       },
//       {
//         question: "Which tag defines a table row?",
//         options: ["<td>", "<tr>", "<th>", "<tb>"],
//         answer: "<tr>"
//       },
//       {
//         question: "Which list type is best for definitions or terms and meanings?",
//         options: [
//           "Ordered List",
//           "Description List",
//           "Numbered List",
//           "Nested List"
//         ],
//         answer: "Description List"
//       },
//       {
//         question: "What is the difference between <th> and <td>?",
//         options: [
//           "<td> is bold and centered; <th> is normal",
//           "<th> is for data; <td> is for headers",
//           "<th> is for headers; <td> is for data",
//           "No difference"
//         ],
//         answer: "<th> is for headers; <td> is for data"
//       }
//     ]
//   },
//   {
//     id: 5,
//     title: "Forms and User Input",
//     learning_objective: [
//       "Create and structure HTML forms",
//       "Use different input types for collecting user data",
//       "Group form elements using <fieldset> and <legend>",
//       "Build a basic registration form"
//     ],
//     subTopics: [
//       {
//         id: 1,
//         subTitle: "5.1. Form Structure",
//         content: [
//           "<form action='' method=''>: Defines a form container and submission behavior."
//         ]
//       },
//       {
//         id: 2,
//         subTitle: "5.2. Input Types",
//         content: [
//           "<input type='text'>, <input type='email'>, <input type='password'>, <input type='checkbox'>, <input type='radio'>, <input type='date'>, <input type='file'>"
//         ]
//       },
//       {
//         id: 3,
//         subTitle: "5.3. Grouping Fields",
//         content: [
//           "<fieldset>: Groups related fields.",
//           "<legend>: Caption for field group."
//         ]
//       }
//     ],
//     quiz: [
//       {
//         question: "Which input type is best for collecting passwords?",
//         options: ["text", "email", "password", "hidden"],
//         answer: "password"
//       },
//       {
//         question: "Which tag allows multi-line user input?",
//         options: ["<input>", "<textarea>", "<multiline>", "<text>"],
//         answer: "<textarea>"
//       },
//       {
//         question: "What is the purpose of the <label> tag?",
//         options: [
//           "To add color to forms",
//           "To display text",
//           "To associate text with input for accessibility",
//           "To validate input"
//         ],
//         answer: "To associate text with input for accessibility"
//       },
//       {
//         question: "How can you let a user upload a file?",
//         options: [
//           "<input type='text'>",
//           "<input type='file'>",
//           "<textarea>",
//           "<upload>"
//         ],
//         answer: "<input type='file'>"
//       },
//       {
//         question: "Which tag groups related fields inside a form?",
//         options: ["<group>", "<legend>", "<fieldset>", "<section>"],
//         answer: "<fieldset>"
//       }
//     ]
//   },
//   {
//     id: 6,
//     title: "Attributes, Entities & Accessibility",
//     learning_objective: [
//       "Use common HTML attributes to style and organize content",
//       "Understand and use basic HTML entities",
//       "Write accessible HTML using alt, aria, and related attributes"
//     ],
//     subTopics: [
//       {
//         id: 1,
//         subTitle: "6.1. Common Attributes",
//         content: [
//           "id, class, style, title, alt, name"
//         ]
//       },
//       {
//         id: 2,
//         subTitle: "6.2. HTML Entities",
//         content: [
//           "&lt;, &gt;, &nbsp;, &amp;, &copy;"
//         ]
//       },
//       {
//         id: 3,
//         subTitle: "6.3. Accessibility",
//         content: [
//           "alt, aria-label, role, tabindex"
//         ]
//       }
//     ],
//     quiz: [
//       {
//         question: "What does the alt attribute do in the <img> tag?",
//         options: [
//           "Sets image size",
//           "Describes the image for accessibility",
//           "Defines image alignment",
//           "Hides the image"
//         ],
//         answer: "Describes the image for accessibility"
//       },
//       {
//         question: "Which of the following is NOT a valid HTML entity?",
//         options: ["&amp;", "&lt;", "&right;", "&nbsp;"],
//         answer: "&right;"
//       },
//       {
//         question: "What is the purpose of the title attribute?",
//         options: [
//           "To add a heading",
//           "To style text",
//           "To show a tooltip on hover",
//           "To link a CSS file"
//         ],
//         answer: "To show a tooltip on hover"
//       },
//       {
//         question: "Which attribute improves keyboard navigation order?",
//         options: ["role", "id", "tabindex", "name"],
//         answer: "tabindex"
//       },
//       {
//         question: "What does aria-label provide?",
//         options: [
//           "A visible label",
//           "A style for form fields",
//           "A text alternative for assistive tech",
//           "A placeholder value"
//         ],
//         answer: "A text alternative for assistive tech"
//       }
//     ]
//   },
//   {
//     id: 7,
//     title: "HTML Layout & Final Project",
//     learning_objective: [
//       "Structure a web page using HTML5 layout tags",
//       "Understand the role of semantic sections in layout",
//       "Use the responsive meta tag for mobile-friendly pages",
//       "Build a simple multi-section website"
//     ],
//     subTopics: [
//       {
//         id: 1,
//         subTitle: "7.1. HTML5 Layout Structure",
//         content: [
//           "<header>, <nav>, <main>, <section>, <aside>, <footer>: Semantic HTML5 layout tags."
//         ]
//       },
//       {
//         id: 2,
//         subTitle: "7.2. Responsive Meta Tag",
//         content: [
//           "<meta name='viewport' content='width=device-width, initial-scale=1.0'>"
//         ]
//       }
//     ],
//     quiz: [
//       {
        
//         question: "Which tag defines the main content area of a webpage?",
//         options: ["<content>", "<section>", "<main>", "<div>"],
//         answer: "<main>"
//       },
//       {
//         question: "What is the purpose of the <nav> tag?",
//         options: [
//           "To create footers",
//           "To hold navigation links",
//           "To define page titles",
//           "To style sidebars"
//         ],
//         answer: "To hold navigation links"
//       },
//       {
//         question: "What does the <footer> tag typically contain?",
//         options: [
//           "Logo and header",
//           "Meta tags",
//           "Navigation bar",
//           "Copyright or links"
//         ],
//         answer: "Copyright or links"
//       },
//       {
//         question: "What is the purpose of the <meta name='viewport'> tag?",
//         options: [
//           "Add SEO keywords",
//           "Control page zoom and scaling on mobile",
//           "Define navigation",
//           "Link a stylesheet"
//         ],
//         answer: "Control page zoom and scaling on mobile"
//       },
//       {
//         question: "Which of the following is a semantic HTML5 tag?",
//         options: ["<div>", "<span>", "<footer>", "<br>"],
//         answer: "<footer>"
//       }
//     ]
//   }
// ];
