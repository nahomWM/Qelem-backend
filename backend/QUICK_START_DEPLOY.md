# Quick Start: Deploy QelemTech Backend

## ✅ What's Ready
- Backend code with 80+ endpoints
- Helper endpoints for frontend compatibility
- File upload with Cloudinary support
- Production-ready configuration

## 🚀 Deploy in 30 Minutes

### 1. Setup MongoDB Atlas (10 min)
```bash
# 1. Go to mongodb.com/cloud/atlas
# 2. Create free account → New project "QelemTech"
# 3. Create M0 FREE cluster
# 4. Database Access → Add user: qelemtech_admin
# 5. Network Access → Allow 0.0.0.0/0
# 6. Get connection string
```

**Connection String Format**:
```
mongodb+srv://qelemtech_admin:PASSWORD@cluster.mongodb.net/qelemtech?retryWrites=true&w=majority
```

### 2. Setup Cloudinary (5 min)
```bash
# 1. Go to cloudinary.com → Sign up free
# 2. Dashboard → Copy credentials:
#    - Cloud Name
#    - API Key  
#    - API Secret
```

### 3. Deploy to Render (15 min)
```bash
# 1. Push to GitHub
git init
git add .
git commit -m "Deploy backend"
git remote add origin https://github.com/YOUR_USERNAME/qelemtech-backend.git
git push -u origin main

# 2. Go to render.com → Sign up with GitHub
# 3. New Web Service → Connect repo
# 4. Configure:
#    - Build: npm install
#    - Start: npm start
#    - Instance: Free
```

**Add Environment Variables in Render**:
```
NODE_ENV=production
PORT=5000
MONGO_URI=<your_atlas_connection_string>
JWT_SECRET=<generate_with_command_below>
CLOUDINARY_CLOUD_NAME=<your_cloud_name>
CLOUDINARY_API_KEY=<your_api_key>
CLOUDINARY_API_SECRET=<your_api_secret>
```

**Generate JWT Secret**:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. Migrate Data (Optional)
```bash
# Using MongoDB Compass (recommended)
# 1. Connect to local: mongodb://localhost:27017/qelemtech
# 2. Export collections as JSON
# 3. Connect to Atlas
# 4. Import collections
```

## ✅ Verify Deployment
```bash
# Test your deployed API
curl https://YOUR-APP.onrender.com/api/courses
curl https://YOUR-APP.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'
```

## 📱 Update Frontend
```javascript
// frontend/src/utils/api.js
const API = axios.create({
  baseURL: 'https://YOUR-APP.onrender.com/api'
});
```

## 🎯 New Endpoints Added
- `GET /student/profile/full` - Complete student data (frontend format)
- `GET /student/courses/:courseId/payment-status` - Payment breakdown
- `POST /api/upload/single` - Upload single file to Cloudinary
- `POST /api/upload/receipt` - Upload payment receipt

## 📚 Full Guide
See `DEPLOYMENT_GUIDE.md` for detailed instructions.

## 🆘 Need Help?
- Render logs: Dashboard → Your service → Logs
- MongoDB: Check Atlas → Metrics
- Cloudinary: Dashboard → Usage

Your backend is production-ready! 🚀
