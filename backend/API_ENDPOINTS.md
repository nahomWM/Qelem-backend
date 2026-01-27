# QelemTech API Documentation

Base URL: `https://your-domain.com/api`

---

## 1. Authentication

### Register Student
- **POST** `/auth/register`
- **Body**: `{ username, email, password, fullName, phoneNumber, educationLevel, courseId, receipt }`
- **Response**: User object with token
- **Note**: Creates pending user awaiting admin approval

### Login
- **POST** `/auth/login`
- **Body**: `{ username, password }`
- **Response**: `{ _id, username, email, role, fullName, token }`
- **Note**: Only active users can login

---

## 2. Public Endpoints (No Auth Required)

### Courses
- **GET** `/courses` - List all approved courses
  - Returns: `[{ id, title, category, shortDescription, duration, price }]`
- **GET** `/courses/:id` - Get course details
  - Returns: `{ id, title, fullDescription, courseOutline, skills, duration, price, instructor, level }`

### Testimonials
- **GET** `/testimonials` - List all testimonials
  - Returns: Array of testimonials with name, role, message, rating, highlight

### FAQs
- **GET** `/faqs` - List all FAQs
  - Returns: Array of FAQs with question, answer, category

### Events
- **GET** `/events` - List all events
  - Returns: `[{ id, name, date, time, locationType, status }]`

### Contacts
- **GET** `/contacts` - List contact information
  - Returns: Array of contacts with type and value

---

## 3. Student Dashboard (Auth: Bearer Token)

### Dashboard & Profile
- **GET** `/student/dashboard` - Get dashboard stats
  - Returns: `{ enrolledCourses, currentTerm, progress, paymentStatus }`
- **GET** `/student/profile` - Get student profile
- **PUT** `/student/profile` - Update profile
  - Body: `{ fullName, email, password, photo }`
- **GET** `/students/:id/profile` - Get student profile by ID
- **PUT** `/students/:id/profile` - Update student profile by ID

### Courses & Progress
- **GET** `/student/courses` - List enrolled courses
- **GET** `/student/courses/:courseId/terms` - Get course terms with lock/unlock status
  - Returns: Terms with status (locked/unlocked) and unlockReason
- **GET** `/student/progress/:courseId` - Get detailed progress
  - Returns: `{ completedLessons, totalLessons, percentage }`

### Assessments
- **GET** `/student/assessments/:termId` - Get quizzes, tests, and projects
- **POST** `/student/quiz/submit` - Submit quiz answers
  - Body: `{ quizId, answers }`
- **POST** `/student/test/submit` - Submit test answers
  - Body: `{ testId, answers }`
- **POST** `/student/project/submit` - Submit project
  - Body: `{ projectId, submissionFile }`

### Payments & Certificates
- **POST** `/student/payment` - Submit new payment
  - Body: `{ courseId, bankName, bankCode, amount, plan, receipt }`
- **GET** `/student/payments` - Get payment history
- **GET** `/student/certificate/:courseId` - Get certificate info

---

## 4. Instructor Flow (Auth: Bearer Token, Role: Instructor)

### Dashboard & Profile
- **GET** `/instructor/:id/dashboard` - Get instructor dashboard
  - Returns: `{ courses, students, assignments }`
- **GET** `/instructor/:id/profile` - Get instructor profile
- **PUT** `/instructor/:id/profile` - Update profile
  - Body: `{ firstName, lastName, email, password }`

### Course Management
- **GET** `/instructor/:id/courses` - List assigned courses
- **POST** `/instructor/:id/courses` - Propose new course
  - Body: `{ title, description, price, level, durationMonths }`
- **PUT** `/instructor/:id/courses/:courseId` - Propose course update (creates revision)
  - Body: Course changes
- **GET** `/instructor/:id/courses/:courseId/terms` - Get course terms and lessons

### Content Management
- **POST** `/instructor/courses/:courseId/terms` - Add term
  - Body: `{ title, termNumber, startDate, endDate }`
- **POST** `/instructor/courses/:courseId/terms/:termNumber/lessons` - Add lesson
  - Body: `{ title, description }`
- **POST** `/instructor/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/materials` - Add material
  - Body: `{ title, url, type }`
- **POST** `/instructor/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/quizzes` - Add quiz
  - Body: `{ title }`
- **POST** `/instructor/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/quizzes/:quizIndex/questions` - Add question
  - Body: `{ question, options, correctAnswer }`
- **POST** `/instructor/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/projects` - Add project
  - Body: `{ title, description, deadline }`
- **POST** `/instructor/courses/:courseId/terms/:termNumber/lessons/:lessonIndex/text` - Add lesson text
  - Body: `{ text }`

### Student Monitoring & Grading
- **GET** `/instructor/students` - List all students in instructor's courses
- **GET** `/instructor/courses/:id/students` - Get students for specific course
- **GET** `/instructor/:id/students/:studentId/progress` - Get student progress
- **POST** `/instructor/:id/students/:studentId/reminder` - Send reminder email
- **GET** `/instructor/:id/courses/:courseId/assignments` - List assignments/projects
- **POST** `/instructor/:id/courses/:courseId/assignments/:projectId/grade` - Grade assignment
  - Body: `{ grade, feedback }`
- **POST** `/instructor/:id/courses/:courseId/assignments/:projectId/feedback` - Send feedback
  - Body: `{ feedback }`

### Analytics
- **GET** `/instructor/dashboard/stats` - Get detailed statistics
- **GET** `/instructor/courses/:id/analytics` - Get course analytics
- **GET** `/instructor/enrollments/recent` - Get recent enrollments

---

## 5. Admin Flow (Auth: Bearer Token, Role: Admin)

### Dashboard & Statistics
- **GET** `/admin/dashboard/stats` - Platform statistics
  - Returns: `{ totalStudents, totalInstructors, totalCourses, monthlyRevenue }`
- **GET** `/admin/users/stats` - User statistics by role
- **GET** `/admin/payments/stats` - Payment statistics
- **GET** `/admin/enrollments/recent` - Recent enrollments
- **GET** `/admin/payments/recent` - Recent payments

### User Management
- **GET** `/admin/users` - List all users
- **GET** `/admin/pending-users` - List users awaiting approval
- **GET** `/admin/users/role/:role` - Get users by role (student/instructor/admin)
- **PUT** `/admin/users/:id/approve` - Approve user and initial payment
- **PUT** `/admin/users/:id/reject` - Reject user registration
- **PUT** `/admin/users/:id/status` - Update user status
  - Body: `{ status }` (pending/active/blocked)
- **PUT** `/admin/users/:id/role` - Change user role
  - Body: `{ role }` (student/instructor/admin)
- **DELETE** `/admin/users/:id` - Delete user

### Payment Management
- **GET** `/admin/payments` - List all payments
- **PUT** `/admin/payments/:id/approve` - Approve payment (unlocks term)
- **PUT** `/admin/payments/:id/reject` - Reject payment

### Course Management
- **GET** `/admin/courses` - List all courses (all statuses)
- **GET** `/admin/course-approvals` - List pending course proposals
- **POST** `/admin/courses` - Create course
  - Body: `{ title, description, durationMonths, price, instructor, courseType, certification }`
- **PUT** `/admin/courses/:id` - Update course
- **PUT** `/admin/courses/:id/status` - Approve/reject course
  - Body: `{ status, rejectionReason }` (pending/approved/rejected)
- **DELETE** `/admin/courses/:id` - Delete course
- **POST** `/admin/terms` - Add term to course
  - Body: `{ courseId, termNumber, startDate, endDate }`

### Course Revisions
- **GET** `/admin/course-revisions` - List pending revisions
- **PUT** `/admin/course-revisions/:id/approve` - Approve and apply revision

### Content CRUD (Admin can manage all content)

#### Testimonials
- **POST** `/testimonials` - Create testimonial
  - Body: `{ name, role, message, image, rating, highlight }`
- **PUT** `/testimonials/:id` - Update testimonial
- **DELETE** `/testimonials/:id` - Delete testimonial

#### Events
- **POST** `/events` - Create event
  - Body: `{ name, description, date, time, locationType, image, category }`
- **PUT** `/events/:id` - Update event
- **DELETE** `/events/:id` - Delete event

#### FAQs
- **POST** `/faqs` - Create FAQ
  - Body: `{ question, answer, category }`
- **PUT** `/faqs/:id` - Update FAQ
- **DELETE** `/faqs/:id` - Delete FAQ

#### Contacts
- **POST** `/contacts` - Create contact
  - Body: `{ type, value }`
- **PUT** `/contacts/:id` - Update contact
- **DELETE** `/contacts/:id` - Delete contact

---

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

Get the token by calling `/auth/login` and include it in subsequent requests.

---

## Workflow Examples

### Student Registration Flow
1. Student registers via `/auth/register` (status: pending)
2. Payment record created automatically (status: pending)
3. Admin approves via `/admin/users/:id/approve`
4. User status → active, Payment status → paid
5. Enrollment created automatically
6. Student can now login via `/auth/login`

### Term Unlocking Logic
Terms are locked/unlocked based on:
- **Date**: `startDate` must be reached
- **Payment**: Payment for that term must be approved (status: paid)
- **Plan**: "all" plan unlocks all terms, "one month" unlocks specific term

### Course Proposal Flow
1. Instructor proposes course via `/instructor/:id/courses`
2. Course created with status: pending
3. Admin reviews via `/admin/course-approvals`
4. Admin approves via `/admin/courses/:id/status`
5. Course becomes visible to students

---

## Error Responses

All endpoints return consistent error format:
```json
{
  "message": "Error description"
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

---

## Notes

- All dates should be in ISO 8601 format
- File uploads (receipts, materials) should be handled separately via `/api/upload`
- Pagination is not implemented yet for list endpoints
- All monetary amounts are in the base currency (no decimals for now)
