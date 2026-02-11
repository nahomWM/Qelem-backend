# QelemTech API Documentation (Final)

Base URL: `https://qelem-backend.onrender.com/api`

## 1. Authentication

### Register
- **POST** `/auth/register`
- **Body**:
  ```json
  {
    "username": "string",
    "email": "string",
    "password": "string",
    "fullName": "string",
    "phoneNumber": "string",
    "educationLevel": "string",
    "country": "string",
    "city": "string",
    "gender": "male | female",
    "role": "student | instructor",
    "courseId": "string (required for students)",
    "receipt": "string (receipt image URL)"
  }
  ```
- **Response**: User object with token.
- **Note**: Creates a `pending` account. Re-registration with same email/username is blocked.

### Login
- **POST** `/auth/login`
- **Body**: `{ "username": "string", "password": "string" }`
- **Response**: `{ "_id", "username", "email", "role", "fullName", "token" }`
- **Note**: Only `active` users can login. Admin is `active` by default.

---

## 2. Public Endpoints (No Auth Required)

### Courses
- **GET** `/courses` - List all approved courses.
  - **Response**: `[ { "id", "title", "category", "description", "image", "duration", "price" } ]`
- **GET** `/courses/:id` - Get course details.
  - **Response**:
    ```json
    {
      "id": "string",
      "title": "string",
      "description": "string",
      "skills": [],
      "duration": "string",
      "price": number,
      "was_price": number,
      "instructor": "fullName",
      "level": "string",
      "image": "url",
      "intro_video": "url",
      "outline": [
        { "id": 1, "term": 1, "title": "string", "content": "string" }
      ]
    }
    ```

### Events
- **GET** `/events` - List all upcoming events.
  - **Response**: `[ { "id", "name", "date", "time", "locationType", "status", "category", "image", "description", "deadline" } ]`

### Testimonials
- **GET** `/testimonials` - List all testimonials.

### FAQs
- **GET** `/faqs` - List all FAQs.

### Contacts
- **GET** `/contacts` - List support contact information.
- **POST** `/contact` (or `/contacts/message`) - Submit contact form.
  - **Body**: `{ "name", "email", "subject", "message" }`

---

## 3. Student Dashboard (Auth: Bearer Token)

- **GET** `/student/dashboard` - Stats & progress summary.
- **GET** `/student/profile/full` - Comprehensive profile (Used by Frontend).
- **PUT** `/student/profile` - Update basic details.
- **GET** `/student/courses` - List enrolled courses.
- **GET** `/student/courses/:courseId/payment-status` - Month-by-month payment breakdown.
- **POST** `/student/payment` - Submit new payment (receipt).
- **GET** `/student/payments` - Personal payment history.
- **GET** `/student/assessments/:termId` - Quizzes and projects for a term.
- **POST** `/student/quiz/submit` - Submit quiz results.
- **POST** `/student/project/submit` - Submit project.

---

## 4. Instructor Flow (Auth: Bearer Token, Role: Instructor)

- **GET** `/instructor/dashboard/stats` - Performance analytics.
- **GET** `/instructor/students` - All students in assigned courses.
- **GET** `/instructor/courses/:id/analytics` - Specific course engagement.
- **POST** `/instructor/:id/courses` - Propose a new course.
- **PUT** `/instructor/:id/courses/:courseId` - Update existing course content.
- **POST** `/instructor/:id/courses/:courseId/assignments/:projectId/grade` - Grade work.

---

## 5. Admin Flow (Auth: Bearer Token, Role: Admin)

### Stats & Analytics
- **GET** `/admin/dashboard/stats` - Total platform stats.
- **GET** `/admin/users/stats` - User counts by role.
- **GET** `/admin/notifications` - Aggregated system alerts.
  - **Response Format**:
    ```json
    {
      "id": "string",
      "type": "PENDING_REGISTRATION | PENDING_PAYMENT | ...",
      "role": "string",
      "person_name": "string",
      "title": "string",
      "image": "url",
      "date": "Feb 11, 2026, 10:45 AM"
    }
    ```

### Approvals
- **GET** `/admin/pending-users` - Detailed list of users awaiting approval.
  - **Includes**: `fullName`, `sex`, `course`, and `paymentHistory` (numeric `plan`).
- **PUT** `/admin/users/:id/approve` - Approve user + initial payment.
- **PUT** `/admin/users/:id/reject` - Reject registration.
- **PUT** `/admin/payments/:id/approve` - Approve a mid-course payment.

### User Management
- **GET** `/admin/users` - All users. Supports filtering: `?role=student | instructor | admin`.

---

## 6. Uploads (Auth: Bearer Token)

- **POST** `/upload/receipt` - Specifically for payment receipts.
- **POST** `/upload/profile-picture` - For user profile photos.
- **POST** `/upload/course-video` - For lesson materials.

---

## 🔑 Test Credentials (Live)

| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `change_this_immediately_123` |
| **Student** | `final_test_student` | `password123` |
| **Instructor** | `final_test_instructor` | `password123` |
