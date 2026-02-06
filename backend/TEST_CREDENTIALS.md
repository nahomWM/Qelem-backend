# QelemTech Production Test Credentials

The backend has been seeded with an initial admin user to allow you to log in and start configuring the platform.

## 🚀 Live Environment
- **Base URL**: `https://qelem-backend.onrender.com/api`
- **Frontend URL**: (Point this to the address above)

## 👤 Admin Access
- **Username**: `admin`
- **Password**: `change_this_immediately_123` (or the one from your `.env`)
- **First Step**: Call `POST /auth/login` to get your JWT Token.

## 🛠️ Key Endpoints to Test
1. **Public Discovery**: `GET /courses`
2. **Registration**: `POST /auth/register` (Requires receipt URL from `/upload/receipt`)
3. **Approval**: `PUT /admin/users/:id/approve` (As Admin)
4. **Full Profile**: `GET /student/profile/full` (Used by Dashboard)

## ⚠️ Security Reminder
> [!IMPORTANT]
> Once you log in as Admin, please use the User Management routes to create your actual staff accounts and then secure the `admin` password.
