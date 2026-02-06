# QelemTech API Documentation

Base URL: `https://qelem-backend.onrender.com/api`

---

## 1. Authentication

### Register Student
- **POST** `/auth/register`
- **Body**: `{ username, email, password, fullName, phoneNumber, educationLevel, courseId, receipt }`
- **Response**: User object with token
- **Note**: Creates pending user awaiting admin approval. Re-registering with same email/username is blocked.

### Login
- **POST** `/auth/login`
- **Body**: `{ username, password }`
- **Response**: `{ _id, username, email, role, fullName, token }`
- **Note**: Only active users can login. Admin is active by default.

---

## 2. Public Endpoints (No Auth Required)

### Courses
- **GET** `/courses` - List all approved courses
- **GET** `/courses/:id` - Get course details

### Testimonials
- **GET** `/testimonials` - List all testimonials

### FAQs
- **GET** `/faqs` - List all FAQs

### Events
- **GET** `/events` - List all upcoming events

### Contacts
- **GET** `/contacts` - List platform contact information

---

## 3. Student Dashboard (Auth: Bearer Token)

### Dashboard & Profile
- **GET** `/student/dashboard` - Get dashboard stats
- **GET** `/student/profile` - Get basic student profile
- **GET** `/student/profile/full` - [NEW] Get comprehensive profile (Used by Frontend)
- **PUT** `/student/profile` - Update profile details
- **GET** `/students/:id/profile` - Get student profile by ID
- **PUT** `/students/:id/profile` - Update student profile by ID

### Courses & Payments
- **GET** `/student/courses` - List enrolled courses
- **GET** `/student/courses/:courseId/terms` - Get course terms and lock status
- **GET** `/student/courses/:courseId/payment-status` - [NEW] Get detailed payment breakdown
- **POST** `/student/payment` - Submit new payment (Wait for Admin approval)
- **GET** `/student/payments` - Get payment history

### Academics
- **GET** `/student/assessments/:termId` - Get quizzes and projects for a term
- **POST** `/student/quiz/submit` - Submit quiz
- **POST** `/student/test/submit` - Submit test
- **POST** `/student/project/submit` - Submit project
- **GET** `/student/progress/:courseId` - Get detailed course progress
- **GET** `/student/certificate/:courseId` - Get certificate if issued

---

## 4. Instructor Flow (Auth: Bearer Token, Role: Instructor)

### Dashboard & Analytics
- **GET** `/instructor/dashboard/stats` - Platform stats for instructor
- **GET** `/instructor/:id/dashboard` - Instructor specific dashboard
- **GET** `/instructor/enrollments/recent` - Recent enrollments in assigned courses
- **GET** `/instructor/courses/:id/analytics` - Specific course analytics

### Student Management
- **GET** `/instructor/students` - List all students in assigned courses
- **GET** `/instructor/courses/:id/students` - Students for a specific course
- **GET** `/instructor/:id/students/:studentId/progress` - Student progress
- **POST** `/instructor/:id/students/:studentId/reminder` - Send reminder email

### Content & Grading
- **GET** `/instructor/:id/courses` - List instructor's courses
- **POST** `/instructor/:id/courses` - Propose new course
- **PUT** `/instructor/:id/courses/:courseId` - Update course content
- **GET** `/instructor/:id/courses/:courseId/terms` - View terms/lessons
- **GET** `/instructor/:id/courses/:courseId/assignments` - List student submissions
- **POST** `/instructor/:id/courses/:courseId/assignments/:projectId/grade` - Grade work
- **POST** `/instructor/:id/courses/:courseId/assignments/:projectId/feedback` - Send feedback

---

## 5. Admin Flow (Auth: Bearer Token, Role: Admin)

### Stats & Recent Activity
- **GET** `/admin/dashboard/stats` - Total stats (Users, Revenue, Courses)
- **GET** `/admin/users/stats` - User stats by role
- **GET** `/admin/payments/stats` - Detailed payment analytics
- **GET** `/admin/enrollments/recent` - recent platform enrollments
- **GET** `/admin/payments/recent` - recent platform payments

### User & Payment Approvals
- **GET** `/admin/pending-users` - Users awaiting registration approval
- **PUT** `/admin/users/:id/approve` - Approve user + initial payment
- **PUT** `/admin/users/:id/reject` - Reject user
- **GET** `/admin/payments` - All platform payments
- **PUT** `/admin/payments/:id/approve` - Approve term payment (Unlocks Term)
- **PUT** `/admin/payments/:id/reject` - Reject payment

### Course & CMS Management
- **GET** `/admin/courses` - All courses (Pending/Approved)
- **GET** `/admin/course-approvals` - List pending course proposals
- **PUT** `/admin/courses/:id/status` - Approve/Reject course
- **POST** `/api/events` - Manage events (CMS)
- **POST** `/api/testimonials` - Manage testimonials (CMS)
- **POST** `/api/faqs` - Manage FAQs (CMS)
- **POST** `/api/contacts` - Manage contacts (CMS)

---

## 6. Uploads (Auth: Bearer Token)

All file uploads are stored persistently in **Cloudinary**.

- **POST** `/upload/single` - Generic single file upload
- **POST** `/upload/multiple` - Generic multiple file upload
- **POST** `/upload/receipt` - Upload payment receipt
- **POST** `/upload/profile-picture` - Upload student/staff photo
- **POST** `/upload/course-video` - Upload course video (Instructor/Admin)
- **DELETE** `/upload/:publicId` - Delete file from Cloudinary (Admin only)

---

## Technical Notes

### JWT Authentication
All protected endpoints require:
`Authorization: Bearer <token>`

### Role Check
Roles are checked in the middleware:
- `protect`: Any authenticated user
- `instructor`: User with role `instructor` OR `admin`
- `admin`: User with role `admin` only

### Dates & Numbers
- Dates are ISO 8601
- Amounts are in ETB (Base Currency)

### Domain
Live API: `https://qelem-backend.onrender.com/api`
Local API: `http://localhost:5000/api`
