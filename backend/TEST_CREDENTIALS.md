# QelemTech API - Test Credentials

Use these credentials to test the API in Postman.

## Test Users

### 🔴 Admin User
- **Username**: `admin`
- **Password**: `password123`
- **Email**: `admin@example.com`
- **Role**: `admin`
- **Status**: `active`

**Permissions**: Full access to all endpoints including:
- User management (approve/reject students)
- Payment approvals
- Course approvals
- Content CRUD (testimonials, events, FAQs, contacts)
- Platform statistics

---

### 🟢 Instructor User
- **Username**: `instructor`
- **Password**: `password123`
- **Email**: `instructor@example.com`
- **Role**: `instructor`
- **Status**: `active`

**Permissions**:
- Propose and manage courses
- Create course content (terms, lessons, quizzes, projects)
- View and monitor students
- Grade assignments
- Send reminders and feedback

---

### 🔵 Student User
- **Username**: `abel123`
- **Password**: `password123`
- **Email**: `abel.mekonnen@example.com`
- **Role**: `student`
- **Status**: `active`

**Permissions**:
- View enrolled courses
- Access unlocked terms
- Submit quizzes, tests, and projects
- Submit payments
- View progress and certificates

---

## Quick Start in Postman

1. **Import Collection**: Import `QelemTech_API_Complete.postman_collection.json`

2. **Login as Admin**:
   ```json
   POST {{baseUrl}}/auth/login
   {
     "username": "admin",
     "password": "password123"
   }
   ```
   The token will be auto-saved to `{{token}}` variable.

3. **Login as Instructor**:
   ```json
   POST {{baseUrl}}/auth/login
   {
     "username": "instructor",
     "password": "password123"
   }
   ```

4. **Login as Student**:
   ```json
   POST {{baseUrl}}/auth/login
   {
     "username": "abel123",
     "password": "password123"
   }
   ```

---

## Testing Workflow

### Student Registration & Approval Flow
1. Register a new student via `/auth/register`
2. Login as **admin**
3. Get pending users: `GET /admin/pending-users`
4. Approve user: `PUT /admin/users/{userId}/approve`
5. Login as the new student

### Course Management Flow
1. Login as **instructor**
2. Propose course: `POST /instructor/{userId}/courses`
3. Login as **admin**
4. Get pending courses: `GET /admin/course-approvals`
5. Approve course: `PUT /admin/courses/{courseId}/status`

### Payment & Term Unlock Flow
1. Login as **student**
2. Submit payment: `POST /student/payment`
3. Login as **admin**
4. Get payments: `GET /admin/payments`
5. Approve payment: `PUT /admin/payments/{paymentId}/approve`
6. Login as **student**
7. Check terms: `GET /student/courses/{courseId}/terms` (should be unlocked)

---

## Notes

- All passwords are `password123` for testing
- The `{{token}}` variable auto-updates after login (test script included)
- Remember to update `{{userId}}`, `{{courseId}}`, etc. variables as needed
- Base URL is set to `http://localhost:5000/api`

---

## Security Reminder

⚠️ **IMPORTANT**: These are test credentials only!
- Change all passwords before production deployment
- Use strong, unique passwords for production
- Never commit credentials to version control
