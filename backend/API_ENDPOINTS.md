# Admin & API Endpoints Reference

Base URL: `/api` (e.g. `http://localhost:5000/api`)

---

## Dashboard (Admin)

| What | Endpoint | Method | Notes |
|------|----------|--------|--------|
| Total students, instructors, courses, monthly revenue | `/admin/dashboard/stats` | GET | Returns `{ totalStudents, totalInstructors, totalCourses, monthlyRevenue }` |
| Recent enrollments (last 10 days by default) | `/admin/enrollments/recent?days=10&limit=10` | GET | Students that enrolled in the last N days |
| Recent payments (last 10 days by default) | `/admin/payments/recent?days=10&limit=10` | GET | Payments in the last N days (student + amount) |

---

## Students & Instructors (Admin)

| What | Endpoint | Method | Response fields |
|------|----------|--------|------------------|
| All students (name, email, phone, joined date) | `/admin/users/role/student` | GET | `firstName, lastName, email, phoneNumber, createdAt` |
| All instructors (name, email, phone, joined date) | `/admin/users/role/instructor` | GET | `firstName, lastName, email, phoneNumber, createdAt` |
| Update user role | `/admin/users/:id/role` | PUT | Body: `{ role: 'student'|'instructor'|'admin' }` |
| Delete user | `/admin/users/:id` | DELETE | - |

---

## Courses (Admin CRUD)

| What | Endpoint | Method | Body / notes |
|------|----------|--------|----------------|
| List all courses | `/admin/courses` | GET | Includes instructor. All statuses. |
| Create course | `/admin/courses` | POST | `title`, `slug?`, `description`, `durationMonths`, `courseType?` (online|onsite|hybrid), `image?`, `certification?`, `instructor`, `price?` |
| Update course | `/admin/courses/:id` | PUT | Same fields as create (partial update) |
| Delete course | `/admin/courses/:id` | DELETE | - |
| Update course status (approve/reject) | `/admin/courses/:id/status` | PUT | Body: `{ status, rejectionReason? }` |

---

## Testimonials (Admin)

| What | Endpoint | Method | Body / notes |
|------|----------|--------|----------------|
| List testimonials | `/testimonials` | GET | Public |
| Add testimonial | `/testimonials` | POST | `name`, `role` (position), `message` (comment), `image?`, `rating?`, `highlight?` (boolean) |
| Update testimonial | `/testimonials/:id` | PUT | Same fields |
| Delete testimonial | `/testimonials/:id` | DELETE | - |

---

## Payments (Admin)

| What | Endpoint | Method | Notes |
|------|----------|--------|--------|
| All payments (table data) | `/payments` | GET | Each row: user, course, `monthPaidFor` (Month), `date` (Due Date), `amount`, `status`, `method`, `receiptImage` (Receipt). Action: use verify/reject by status. |
| Approve payment | `/payments/:id/verify` | PUT | Body: `{ notes? }` → sets status to `paid` |
| Reject payment | `/payments/:id/reject` | PUT | Body: `{ notes? }` → sets status to `rejected` |
| Payment stats | `/payments/stats` or `/admin/payments/stats` | GET | totalRevenue, pendingPaidFailed counts |

---

## Admin Profile

| What | Endpoint | Method | Notes |
|------|----------|--------|--------|
| Current admin (or any user) profile | `/users/profile` | GET | Use with `Authorization: Bearer <token>`. Returns full profile including `createdAt` (joined date). |

---

## Auth

| What | Endpoint | Method |
|------|----------|--------|
| Login | `/auth/login` | POST | Body: `{ email, password }` |
| Register | `/auth/register` | POST | Body: user fields |

All admin routes require header: `Authorization: Bearer <jwt>` and user role `admin`.
