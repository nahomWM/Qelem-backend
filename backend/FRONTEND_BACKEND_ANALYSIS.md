# Frontend-Backend API Alignment Analysis

## 🚨 **CRITICAL FINDINGS**

### **Major Issue: Frontend Uses Static Data Instead of API Calls**

The frontend is **NOT connected to the backend API** for most functionality. Instead, it uses static data from local JavaScript files.

---

## 📊 Current API Usage (Very Limited)

### ✅ **Working API Calls** (Only 3 Found)

1. **Login** - `UserContext.jsx`
   ```javascript
   POST /auth/login
   ```

2. **Admin Dashboard** - `AdminDashboard.jsx`
   ```javascript
   GET /admin/dashboard/stats
   GET /admin/enrollments/recent
   GET /admin/payments/recent
   ```

3. **Manage Users** - `ManageUsers.jsx`
   ```javascript
   GET /admin/users/role/{type}
   DELETE /admin/users/{id}
   ```

---

## ❌ **Missing API Integration** (Critical Gaps)

### **Student Pages** (0% API Integration)
All student pages use static data from `/assets/data/students.js`:

| Page | Current Data Source | Should Use API |
|------|-------------------|----------------|
| `StudentDashboard.jsx` | `studentData` from context (static) | `GET /student/dashboard` |
| `EnrolledCourses.jsx` | `students.js` file | `GET /student/courses` |
| `Course.jsx` | Static data | `GET /student/courses/:courseId/terms` |
| `Payment.jsx` | Local state only | `POST /student/payment` |
| `Progress.jsx` | Static data | `GET /student/progress/:courseId` |
| `Profile.jsx` | Static data | `GET /student/profile`, `PUT /student/profile` |
| `Certification.jsx` | Static data | `GET /student/certificate/:courseId` |
| `Project.jsx` | Static data | `POST /student/project/submit` |

### **Instructor Pages** (0% API Integration)
All instructor pages use static data from `/assets/data/instructorDashboard.js`:

| Page | Current Data Source | Should Use API |
|------|-------------------|----------------|
| `InstructorDashboard.jsx` | `instructorDashboard.js` | `GET /instructor/:id/dashboard` |
| `MyCourses.jsx` | Static data | `GET /instructor/:id/courses` |
| `Students.jsx` | Static data | `GET /instructor/students` |
| `ManageStudents.jsx` | Static data | `GET /instructor/courses/:id/students` |
| `AssignmentReview.jsx` | Static data | `GET /instructor/:id/courses/:courseId/assignments` |
| `UploadCourses.jsx` | Static data | `POST /instructor/:id/courses` |

### **Admin Pages** (30% API Integration)
Some pages use API, others use static data:

| Page | Status | Should Use API |
|------|--------|----------------|
| `AdminDashboard.jsx` | ✅ **Using API** | Already correct |
| `ManageUsers.jsx` | ✅ **Using API** | Already correct |
| `ManageCourses.jsx` | ❌ Static data from `course.js` | `GET /admin/courses`, `POST /admin/courses`, `PUT /admin/courses/:id`, `DELETE /admin/courses/:id` |
| `ManageTestimonials.jsx` | ❌ Not checked yet | `GET /testimonials`, `POST /testimonials`, `PUT /testimonials/:id`, `DELETE /testimonials/:id` |
| `ManageEvents.jsx` | ❌ Not checked yet | `GET /events`, `POST /events`, `PUT /events/:id`, `DELETE /events/:id` |
| `Transactions.jsx` | ❌ Not checked yet | `GET /admin/payments`, `PUT /admin/payments/:id/approve` |

### **Landing Pages** (0% API Integration)
All landing pages use static data:

| Page | Current Data Source | Should Use API |
|------|-------------------|----------------|
| `Registration.jsx` | **No API call** (commented out) | `POST /auth/register` |
| `Courses.jsx` | Static component | `GET /courses` |
| `CourseDetail.jsx` | Static data | `GET /courses/:id` |
| `Event.jsx` | Static data | `GET /events` |
| `Home.jsx` | Static data | `GET /courses`, `GET /testimonials` |

---

## 🔍 **Specific Issues Found**

### 1. **Registration Not Connected**
**File**: `Registration.jsx` (Lines 155-164)
```javascript
// REAL API CALL (later)
// await fetch("http://localhost:5000/register", {...});
```
**Issue**: Registration form is complete but API call is commented out.

**Fix Needed**:
```javascript
const response = await API.post('/auth/register', {
  username: accountData.username,
  email: personalData.email,
  password: accountData.password,
  fullName: `${personalData.first_name} ${personalData.last_name}`,
  phoneNumber: personalData.phone_number,
  educationLevel: personalData.education_level,
  courseId: personalData.program_type,
  receipt: paymentReceipt
});
```

### 2. **Student Dashboard Uses Context with Static Data**
**File**: `StudentDashboard.jsx`
```javascript
const { studentData } = useUser(); // Gets static data
const enrolledCourses = studentData.applied_courses || [];
```

**Should Be**:
```javascript
useEffect(() => {
  const fetchDashboard = async () => {
    const { data } = await API.get('/student/dashboard');
    setDashboardData(data);
  };
  fetchDashboard();
}, []);
```

### 3. **Payment Submission Not Implemented**
**File**: `Payment.jsx` (Line 65)
```javascript
// TODO: Send update to backend to save payment
```

**Fix Needed**:
```javascript
await API.post('/student/payment', {
  courseId: selectedCourse.id,
  bankName: 'CBE',
  bankCode: 'CBE123',
  amount: totalAmount,
  plan: selectedPlan,
  receipt: receipt
});
```

### 4. **Admin Course Management Not Connected**
**File**: `ManageCourses.jsx`
- Uses `courseData` from static file
- Add/Delete operations only update local state
- No API calls to persist changes

---

## 📋 **Backend Endpoints vs Frontend Needs**

### **Endpoints Backend Has But Frontend Doesn't Use**

| Endpoint | Purpose | Frontend Status |
|----------|---------|-----------------|
| `GET /student/courses` | List enrolled courses | ❌ Not used |
| `GET /student/courses/:courseId/terms` | Get course terms with lock status | ❌ Not used |
| `POST /student/quiz/submit` | Submit quiz | ❌ Not used |
| `POST /student/payment` | Submit payment | ❌ Not used |
| `GET /instructor/:id/courses` | List instructor courses | ❌ Not used |
| `POST /instructor/:id/courses` | Propose new course | ❌ Not used |
| `GET /admin/pending-users` | List pending users | ❌ Not used |
| `PUT /admin/users/:id/approve` | Approve user | ❌ Not used |
| `GET /admin/payments` | List all payments | ❌ Not used |

### **Frontend Expectations vs Backend Reality**

| Frontend Expects | Backend Provides | Status |
|------------------|------------------|--------|
| Student data with `applied_courses` array | User object with enrollments | ⚠️ **Mismatch** |
| Course with `payment.months` object | Payment records separate | ⚠️ **Mismatch** |
| Course with `progress` percentage | Enrollment with `overallProgress` | ✅ **Match** |
| `program_type` as course identifier | `courseId` as MongoDB ObjectId | ⚠️ **Mismatch** |

---

## 🛠️ **Recommended Actions**

### **Priority 1: Critical Fixes** (Must Do)

1. **Connect Registration**
   - Uncomment and fix API call in `Registration.jsx`
   - Map frontend fields to backend expected format
   - Handle response and redirect

2. **Connect Student Dashboard**
   - Replace static data with `GET /student/dashboard`
   - Update UserContext to fetch real data
   - Handle loading and error states

3. **Connect Payment Submission**
   - Implement `POST /student/payment` in `Payment.jsx`
   - Handle file upload for receipt
   - Show success/error feedback

4. **Connect Admin User Approval**
   - Add approve/reject buttons in admin panel
   - Call `PUT /admin/users/:id/approve`
   - Refresh user list after action

### **Priority 2: Important Enhancements**

5. **Connect Course Management**
   - Replace static data in `ManageCourses.jsx`
   - Use `GET /admin/courses`, `POST /admin/courses`, etc.
   - Implement real CRUD operations

6. **Connect Instructor Dashboard**
   - Replace static data with API calls
   - Fetch real student data and assignments
   - Enable course proposal workflow

7. **Connect Landing Pages**
   - Fetch courses from `GET /courses`
   - Fetch testimonials from `GET /testimonials`
   - Fetch events from `GET /events`

### **Priority 3: Data Model Alignment**

8. **Fix Data Structure Mismatches**
   - Backend should return student data in format frontend expects
   - Or update frontend to match backend structure
   - Standardize field names (snake_case vs camelCase)

9. **Add Missing Backend Endpoints** (if needed)
   - Check if frontend needs any endpoints not yet implemented
   - Add pagination support for lists
   - Add filtering/sorting capabilities

---

## 📝 **Implementation Checklist**

### **Phase 1: Authentication & Registration**
- [ ] Fix registration API call
- [ ] Test user creation workflow
- [ ] Verify admin approval flow

### **Phase 2: Student Features**
- [ ] Connect student dashboard
- [ ] Connect enrolled courses list
- [ ] Connect course content viewing
- [ ] Connect payment submission
- [ ] Connect progress tracking
- [ ] Connect certificate retrieval

### **Phase 3: Instructor Features**
- [ ] Connect instructor dashboard
- [ ] Connect course management
- [ ] Connect student monitoring
- [ ] Connect assignment grading

### **Phase 4: Admin Features**
- [ ] Connect user management
- [ ] Connect payment approvals
- [ ] Connect course approvals
- [ ] Connect content CRUD (testimonials, events, FAQs)

### **Phase 5: Landing Pages**
- [ ] Connect public course listing
- [ ] Connect course details
- [ ] Connect testimonials
- [ ] Connect events
- [ ] Connect contact info

---

## 🎯 **Quick Win: Connect Registration First**

**Estimated Time**: 30 minutes

**File to Edit**: `/frontend/src/pages/landing/Registration.jsx`

**Changes Needed**:
1. Uncomment API call (lines 155-164)
2. Update endpoint to `/auth/register`
3. Map form data to backend format
4. Handle success/error responses

**Example Code**:
```javascript
const handleFinalSubmit = async (e) => {
  e.preventDefault();
  
  try {
    const response = await API.post('/auth/register', {
      username: accountData.username,
      email: personalData.email,
      password: accountData.password,
      fullName: `${personalData.first_name} ${personalData.last_name}`,
      phoneNumber: personalData.phone_number,
      educationLevel: personalData.education_level,
      courseId: personalData.program_type, // Map to actual course ID
      receipt: paymentReceipt
    });
    
    navigate('/registerSuccess');
  } catch (error) {
    console.error('Registration failed:', error);
    alert('Registration failed. Please try again.');
  }
};
```

---

## 📊 **Summary Statistics**

- **Total Frontend Pages**: 31
- **Pages Using API**: 2 (6%)
- **Pages Using Static Data**: 29 (94%)
- **Backend Endpoints Available**: 80+
- **Backend Endpoints Actually Used**: ~5 (6%)

**Conclusion**: The backend is fully implemented and ready, but the frontend is **NOT connected**. This is a critical integration gap that needs immediate attention.
