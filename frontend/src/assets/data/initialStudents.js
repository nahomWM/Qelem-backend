export const initialStudents = [
  {
    id: 1,
    fullName: "Abel Mekonnen",
    email: "abel@gmail.com",
    sex: "Male",
    course: {
      name: "React",
      durationMonths: 3,
      monthlyFee: 1200,
    },
    progress: 0,
    registrationStatus: "pending",
    paymentStatus : "not eligiable",
    paymentHistory: [
      {
        id: 1,
        dueDate: "2026-01-12",
        amount: 3600,          // total for all 3 months
        receipt: "receipt1.jpg",
        status: "pending",     // waiting approval
        isFirstPayment: true,
        plan: 3,  // months this payment covers
      },
    ],
  },

  {
    id: 2,
    fullName: "Sara Alemu",
    email: "sara@gmail.com",
    sex: "Female",
    course: {
      name: "React",
      durationMonths: 3,
      monthlyFee: 1200,
    },
    progress: 0,
    registrationStatus: "registered",
    paymentStatus : "not eligiable",
    paymentHistory: [
      {
        id: 1,
        dueDate: "2026-01-12",
        amount: 1200,
        receipt: "receipt2.jpg",
        status: "approved",
        isFirstPayment: true,
        plan: 1,  // only first month
      },
      {
        id: 2,
        dueDate: "2026-02-12",
        amount: 2400,
        receipt: "receipt3.jpg",
        status: "pending",
        isFirstPayment: false,
        plan: 2, // covered by one payment
      },
    ],
  },

  {
    id: 3,
    fullName: "Muluken Kassae",
    email: "muluken@gmail.com",
    sex: "male",
    course: {
      name: "react",
      durationMonths: 3,
      monthlyFee: 1200,
    },
    progress: 0,
    registrationStatus: "registered",
    paymentStatus : "not eligiable",
    paymentHistory: [
      {
        id: 1,
        dueDate: "2026-01-12",
        amount: 1200,
        receipt: "receipt2.jpg",
        status: "approved",
        isFirstPayment: true,
        plan: 1,  // only first month
      },
      {
        id: 2,
        dueDate: "2026-02-12",
        amount: 1200,
        receipt: "receipt3.jpg",
        status: "pending",
        isFirstPayment: false,
        plan: 1, // covered by one payment
      },
      {
        id: 3,
        dueDate: "2026-03-12",
        amount: 1200,
        receipt: null,
        status: "pending",
        isFirstPayment: false,
        plan: 1, // covered by one payment
      },
    ],
  },
];
