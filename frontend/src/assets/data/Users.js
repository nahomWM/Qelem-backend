export const users = [
{
    id: 1,
    role: "student",
    name: "Abel Mekonnen",
    email: "abel.mekonnen@example.com",
    phone: "0912345678",
    enrolledCourses: 2,
    courses: [
      {
        course_name: "Frontend Web Development",
        plan: "one",
        registration_date: "2025-01-10",
        method: "bank_transfer",
        initialPaymentStatus: "pending", // pending, approved, rejected
        receipt: "/receipts/abel_frontend.png", // or .jpg
      },
      {
        course_name: "Backend Web Development",
        plan: "all",
        registration_date: "2025-01-15",
        method: "chapa",
        initialPaymentStatus: "approved",
        receipt: null, // Chapa payments don’t need receipt
      },
    ],
    joined: "2025-01-10",
  },
  {
    id: 2,
    role: "instructor",
    assigned_course_id : "1",
    name: "Daniel Kassaw",
    email: "daniel.kassaw@example.com",
    phone: "0911223344",
    totalCourses: 3,
    joined: "2024-12-05",
  },
];
