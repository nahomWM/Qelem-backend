# QelemTech Backend

Educational platform backend API built with Node.js, Express, and MongoDB.

## Features

- **Role-based Access Control**: Student, Instructor, Admin roles
- **Student Registration Workflow**: Payment screenshot upload with admin approval
- **Dynamic Term Unlocking**: Based on payment status and dates
- **Course Management**: Instructors propose courses, admins approve
- **Content Management**: Full CRUD for courses, terms, lessons, quizzes, projects
- **Payment Tracking**: Monthly payment submissions with admin verification
- **Progress Tracking**: Student progress monitoring and certificates

## Tech Stack

- Node.js & Express
- MongoDB & Mongoose
- JWT Authentication
- Bcrypt for password hashing
- Cloudinary for persistent file storage

## Installation

```bash
npm install
```

## Environment Variables

Create a `.env` file:

```env
NODE_ENV=production
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## Running the Server

```bash
# Development
npm run dev

# Production
npm start
```

## API Documentation

See [API_ENDPOINTS.md](./API_ENDPOINTS.md) for complete API documentation.

## Postman Collection

Import `QelemTech_API_Complete.postman_collection.json` into Postman to test all endpoints.

## Project Structure

```
backend/
├── config/          # Database configuration
├── controllers/     # Request handlers
├── middleware/      # Auth & error handling
├── models/          # Mongoose schemas
├── routes/          # API routes
├── utils/           # Helper functions
├── uploads/         # File uploads directory
└── server.js        # Entry point
```

## Deployment

1. Set environment variables on your hosting platform
2. Ensure MongoDB is accessible
3. Run `npm install --production`
4. Start with `npm start`

## License

MIT
