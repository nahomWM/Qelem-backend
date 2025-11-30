import { assets } from "../assets";


export const students = [
  {
    id: 1,
    role: 'student',
    first_name: "Abel",
    last_name: "Mekonnen",
    email_address: "abel.mekonnen@example.com",
    location: 'Adis Abeba, AA',
    phoneNumber: '0989054767',
    education_level: "university",
    username: 'abel123',
    password: "123456",
    enrolled: true,
    registration_date: "12/10/2022",
    profile: {
      photo: null,
      bio: 'Passionate about front-end development and lifelong learning. I enjoy building beautiful, accessible interfaces and diving into new technologies.',
      linkdin: '',
      github: '',
      skills : ['HTML','CSS']
    },

    overall_progress : 10,

    applied_courses: [
      {
        id : 1,
        course_name : "frontend",
        progress: 10,
        price : 500,
        duration: 3,
        applied_date : "2024-12-10",
        certification : {
          cert_id: 'CERT-001',
          title: "Frontend Web Development",
          issued: true,
          issueDate: '2023-12-05',
          message : "Congrats on your certification! Your hard work and dedication really shine. Keep reaching for the stars!",
        },
        payment: {
          status :"warning",
         
          months: {
            month_1: {
              date: "10/12/2020",
              status: "paied",
              amount: 500
            },
             month_2: {
              date: "",
              status: "",
              amount: ""
            },
             month_3: {
              date: "",
              status: "",
              amount: ""
            },
          
          }
        },
       terms: [
          {
            id: 1,
            term: "Term 11",
            title: "HTML",
            progress: 80, // term progress
            test:"pending",
          },
          {
            id: 2,
            term: "Term 2",
            title: "CSS",
            progress: 40,
            topics: [
              { id: 1, title: "CSS Basics", completed: false },
              { id: 2, title: "CSS History", completed: false },
              
            ],
          },
        ],
      },
      {
        id : 2,
        course_id: 3,
        course_name : "backend",
        progress: 10,
        price: 600,
        duration: 4,
        applied_date : "2024-12-10",
        certification : {
          cert_id: 'CERT-002',
          title: "Backend Web Development",
          issued: false,
          issueDate: null,
          message : "",
        },
        
        payment: {
          status :"eligible",
          
          months: {
            month_1: {
              date: "10/12/2020",
              status: "paied",
              amount: 600,
            },
             month_2: {
              date: "",
              status: "",
              amount: ""
            },
             month_3: {
              date: "",
              status: "",
              amount: ""
            },
             month_4: {
              date: "",
              status: "",
              amount: ""
            },
          
          }
        },
        terms: [
          {
            id: 1,
            term: "Term 1",
            title: "HTML",
            progress: 80, // term progress
            topics: [
              { id: 1, title: "HTML Basics", completed: true },
              { id: 2, title: "Formatting", completed: false },
            ],
          },
          {
            id: 2,
            term: "Term 2",
            title: "CSS",
            progress: 40,
            topics: [
              { id: 1, title: "CSS Basics", completed: false },
              { id: 2, title: "CSS History", completed: false },
            ],
          },
        ],
      }
    ]
  },


    {
    id: 2,
    role: 'student',
    first_name: "Muluken",
    last_name: "Kassaw",
    email_address: "muluken.kassaw@example.com",
    location: 'Mehal Meda, MM',
    phoneNumber: '0989054767',
    education_level: "university",
    username: 'muluken',
    password: "1234567",
    enrolled: true,
    registration_date: "14/10/2022",
    profile: {
      photo: assets.p1,
      bio: 'Passionate about front-end development and lifelong learning. I enjoy building beautiful, accessible interfaces and diving into new technologies.',
      linkdin: 'Muluken',
      github: '',
      skills : ['React','Node-js']
    },

    overall_progress : 40,

    applied_courses: [
      {
        id : 1,
        course_name : "frontend",
        progress: 30,
        price: 500,
        duration: 3,
        applied_date : "2024-12-10",
        certification : {
          cert_id: 'CERT-002',
          title: "Frontend Web Development",
          issued: false,
          issueDate: '2023-12-05',
          message : "Congrats on your certification! Your hard work and dedication really shine. Keep reaching for the stars!",
        },
        payment: {
          status :"eligible",
          
          months: {
            month_1: {
              date: "10/12/2020",
              status: "paid",
              amount: 500
            },
             month_2: {
              date: "10/12/2020",
              status: "paid",
              amount: 500
            },
             month_3: {
              date: "",
              status: "",
              amount: 103
            },
            
          
          }
        },
        terms: [
          {
            id: 1,
            term: "Term 1",
            title: "HTML",
            progress: 80, // term progress
            topics: [
              { id: 1, title: "HTML Basics", completed: true },
              { id: 2, title: "Formatting", completed: false },
            ],
          },
          {
            id: 2,
            term: "Term 2",
            title: "CSS",
            progress: 40,
            topics: [
              { id: 1, title: "CSS Basics", completed: false },
              { id: 2, title: "CSS History", completed: false },
            ],
          },
        ],
      },
      
    ]
  },
  {
    id: 3,
    role: 'admin',
    first_name: "Abebe",
    last_name: "Kebede",
    email_address: "abel.mekonnen@example.com",
    location: 'Adis Abeba, AA',
    phoneNumber: '0989054767',
    education_level: "university",
    username: 'admin',
    password: "admin",
    enrolled: true,
    registration_date: "12/10/2022",
    profile: {
      photo: assets.logo,
      
    },
  },

  {
    id: 4,
    role: 'instructor',
    assigned_course_id : "2",
    first_name: "Nahom",
    last_name: "Weldemedhn",
    email_address: "abel.mekonnen@example.com",
    location: 'Adis Abeba, AA',
    phoneNumber: '0989054767',
    education_level: "university",
    username: 'instructor',
    password: "instructor",
    enrolled: true,
    registration_date: "12/10/2022",
    profile: {
      photo: assets.p4,
      
    },
  }
];
