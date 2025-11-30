export const transactions = [
  {
    id: 1,
    student_name: "Abel Mekonnen",
    student_email: "abel.mekonnen@example.com",
    enrolled_courses: [
      {
        course_name: "Frontend Web Development",
        plan: "one", // one = monthly, all = full
        registration_date: "2025-01-10",
        method: "bank_transfer", // chapa or bank_transfer
        months: [
          {
            month: "month_1",
            due_date: "2025-02-10",
            amount: 108,
            status: "paid",
            receipt_url: "https://example.com/receipt1.jpg",
          },
          {
            month: "month_2",
            due_date: "2025-03-10",
            amount: 108,
            status: "pending",
            receipt_url: null,
          },
          {
            month: "month_3",
            due_date: "2025-04-10",
            amount: 108,
            status: "pending",
            receipt_url: null,
          },
        ],
      },
      {
        course_name: "Backend Web Development",
        plan: "all", // full payment
        registration_date: "2025-01-15",
        method: "chapa",
        months: [
          {
            month: "all",
            due_date: "2025-02-15",
            amount: 300,
            status: "paid",
            receipt_url: null,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    student_name: "Mahder Asefa",
    student_email: "mahder.asefa@example.com",
    enrolled_courses: [
      {
        course_name: "Fullstack Web Development",
        plan: "one",
        registration_date: "2025-03-01",
        method: "bank_transfer",
        months: [
          {
            month: "month_1",
            due_date: "2025-04-01",
            amount: 150,
            status: "paid",
            receipt_url: "https://example.com/receipt_fs1.jpg",
          },
          {
            month: "month_2",
            due_date: "2025-05-01",
            amount: 150,
            status: "pending",
            receipt_url: null,
          },
          {
            month: "month_3",
            due_date: "2025-06-01",
            amount: 150,
            status: "pending",
            receipt_url: null,
          },
          {
            month: "month_4",
            due_date: "2025-07-01",
            amount: 150,
            status: "pending",
            receipt_url: null,
          },
          {
            month: "month_5",
            due_date: "2025-08-01",
            amount: 150,
            status: "pending",
            receipt_url: null,
          },
          {
            month: "month_6",
            due_date: "2025-09-01",
            amount: 150,
            status: "pending",
            receipt_url: null,
          },
          {
            month: "month_7",
            due_date: "2025-10-01",
            amount: 150,
            status: "pending",
            receipt_url: null,
          },
        ],
      },
    ],
  },
];
