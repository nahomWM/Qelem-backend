# QelemTech Backend - Complete Deployment Guide

## 🚀 Free Deployment Stack

- **Backend Hosting**: Render.com (Free tier)
- **Database**: MongoDB Atlas (Free tier - 512MB)
- **File Storage**: Cloudinary (Free tier - 25GB bandwidth/month)

---

## 📋 Pre-Deployment Checklist

### 1. **Migrate Local MongoDB to Atlas**

#### Step 1: Create MongoDB Atlas Account
1. Go to [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for free account
3. Create a new project: "QelemTech"

#### Step 2: Create Free Cluster
1. Click "Build a Database"
2. Choose **M0 FREE** tier
3. Select region closest to you (e.g., AWS / eu-west-1)
4. Cluster name: `qelemtech-cluster`
5. Click "Create"

#### Step 3: Setup Database Access
1. Go to "Database Access" (left sidebar)
2. Click "Add New Database User"
3. **Authentication Method**: Password
4. **Username**: `qelemtech_admin`
5. **Password**: Generate secure password (save it!)
6. **Database User Privileges**: Read and write to any database
7. Click "Add User"

#### Step 4: Setup Network Access
1. Go to "Network Access" (left sidebar)
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (0.0.0.0/0)
   - ⚠️ For production, restrict to Render's IPs later
4. Click "Confirm"

#### Step 5: Get Connection String
1. Go to "Database" → Click "Connect"
2. Choose "Connect your application"
3. Driver: Node.js, Version: 5.5 or later
4. Copy connection string:
   ```
   mongodb+srv://qelemtech_admin:<password>@qelemtech-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
5. Replace `<password>` with your actual password
6. Add database name: `/qelemtech` before the `?`
   ```
   mongodb+srv://qelemtech_admin:YOUR_PASSWORD@qelemtech-cluster.xxxxx.mongodb.net/qelemtech?retryWrites=true&w=majority
   ```

#### Step 6: Migrate Local Data to Atlas

**Option A: Using MongoDB Compass (Recommended)**
1. Download [MongoDB Compass](https://www.mongodb.com/products/compass)
2. Connect to your local MongoDB: `mongodb://localhost:27017/qelemtech`
3. Export each collection:
   - Right-click collection → Export Collection → JSON
4. Connect to Atlas using connection string
5. Import each collection:
   - Right-click collection → Import Data → Select JSON files

**Option B: Using mongodump/mongorestore**
```bash
# Export from local
mongodump --db=qelemtech --out=./backup

# Import to Atlas
mongorestore --uri="mongodb+srv://qelemtech_admin:YOUR_PASSWORD@qelemtech-cluster.xxxxx.mongodb.net/qelemtech" ./backup/qelemtech
```

---

### 2. **Setup Cloudinary for File Storage**

#### Step 1: Create Cloudinary Account
1. Go to [cloudinary.com](https://cloudinary.com)
2. Sign up for free account
3. Verify email

#### Step 2: Get API Credentials
1. Go to Dashboard
2. Copy these values:
   - **Cloud Name**: `your_cloud_name`
   - **API Key**: `123456789012345`
   - **API Secret**: `abcdefghijklmnopqrstuvwxyz`

#### Step 3: Install Cloudinary Package
```bash
cd /home/nahom/Documents/Qelem/QelemTech/backend
npm install cloudinary multer-storage-cloudinary
```

#### Step 4: Create Upload Utility
Create `utils/cloudinaryConfig.js`:
```javascript
const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'qelemtech',
    allowed_formats: ['jpg', 'jpeg', 'png', 'pdf', 'zip'],
    transformation: [{ width: 500, height: 500, crop: 'limit' }]
  }
});

const upload = multer({ storage: storage });

module.exports = { cloudinary, upload };
```

#### Step 5: Add Upload Route
Create `routes/uploadRoutes.js`:
```javascript
const express = require('express');
const router = express.Router();
const { upload } = require('../utils/cloudinaryConfig');
const { protect } = require('../middleware/authMiddleware');

// Upload single file
router.post('/single', protect, upload.single('file'), (req, res) => {
  res.json({
    success: true,
    url: req.file.path,
    filename: req.file.filename
  });
});

// Upload multiple files
router.post('/multiple', protect, upload.array('files', 10), (req, res) => {
  const urls = req.files.map(file => ({
    url: file.path,
    filename: file.filename
  }));
  res.json({
    success: true,
    files: urls
  });
});

module.exports = router;
```

#### Step 6: Register Upload Route in server.js
```javascript
const uploadRoutes = require('./routes/uploadRoutes');
app.use('/api/upload', uploadRoutes);
```

---

### 3. **Prepare Backend for Deployment**

#### Step 1: Update Environment Variables
Create `.env.production` (don't commit!):
```env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://qelemtech_admin:YOUR_PASSWORD@qelemtech-cluster.xxxxx.mongodb.net/qelemtech?retryWrites=true&w=majority
JWT_SECRET=your_super_secure_random_jwt_secret_min_32_chars
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz
```

#### Step 2: Update package.json
```json
{
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
  },
  "engines": {
    "node": ">=18.0.0",
    "npm": ">=9.0.0"
  }
}
```

#### Step 3: Add CORS for Frontend
Update `server.js`:
```javascript
const cors = require('cors');

// CORS configuration
const corsOptions = {
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
};
app.use(cors(corsOptions));
```

---

## 🚀 Deploy to Render

### Step 1: Push Code to GitHub
```bash
cd /home/nahom/Documents/Qelem/QelemTech/backend

# Initialize git if not already
git init
git add .
git commit -m "Prepare for deployment"

# Create GitHub repo and push
git remote add origin https://github.com/YOUR_USERNAME/qelemtech-backend.git
git branch -M main
git push -u origin main
```

### Step 2: Create Render Account
1. Go to [render.com](https://render.com)
2. Sign up with GitHub
3. Authorize Render to access your repositories

### Step 3: Create New Web Service
1. Click "New +" → "Web Service"
2. Connect your GitHub repository: `qelemtech-backend`
3. Configure:
   - **Name**: `qelemtech-api`
   - **Region**: Choose closest to you
   - **Branch**: `main`
   - **Root Directory**: Leave empty
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: **Free**

### Step 4: Add Environment Variables
In Render dashboard, go to "Environment" tab and add:
```
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://qelemtech_admin:YOUR_PASSWORD@qelemtech-cluster.xxxxx.mongodb.net/qelemtech?retryWrites=true&w=majority
JWT_SECRET=your_super_secure_random_jwt_secret_min_32_chars
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=123456789012345
CLOUDINARY_API_SECRET=abcdefghijklmnopqrstuvwxyz
```

### Step 5: Deploy
1. Click "Create Web Service"
2. Wait for deployment (5-10 minutes)
3. Your API will be live at: `https://qelemtech-api.onrender.com`

---

## ✅ Post-Deployment Verification

### 1. Test API Endpoints
```bash
# Test health check
curl https://qelemtech-api.onrender.com/

# Test login
curl -X POST https://qelemtech-api.onrender.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password123"}'

# Test public courses
curl https://qelemtech-api.onrender.com/api/courses
```

### 2. Update Postman Collection
1. Open Postman
2. Update `baseUrl` variable to: `https://qelemtech-api.onrender.com/api`
3. Test all endpoints

### 3. Monitor Logs
- Go to Render dashboard → Your service → "Logs" tab
- Watch for errors or issues

---

## 🔧 Common Issues & Solutions

### Issue 1: "Application failed to respond"
**Solution**: Check Render logs for errors. Usually:
- Missing environment variables
- MongoDB connection string incorrect
- Port not set to `process.env.PORT`

### Issue 2: "CORS Error"
**Solution**: Add frontend URL to CORS whitelist:
```javascript
const corsOptions = {
  origin: ['https://your-frontend.com', 'http://localhost:3000'],
  credentials: true
};
```

### Issue 3: "File Upload Fails"
**Solution**: 
- Verify Cloudinary credentials
- Check file size limits (Render free tier: 512MB RAM)
- Use Cloudinary's transformation to resize images

### Issue 4: "Database Connection Timeout"
**Solution**:
- Check MongoDB Atlas IP whitelist (should be 0.0.0.0/0)
- Verify connection string has correct password
- Ensure database user has proper permissions

---

## 📊 Free Tier Limits

### Render Free Tier
- ✅ 750 hours/month (enough for 1 service)
- ✅ 512MB RAM
- ✅ Automatic SSL
- ⚠️ Spins down after 15 min inactivity (cold start ~30s)
- ⚠️ 100GB bandwidth/month

### MongoDB Atlas Free Tier
- ✅ 512MB storage
- ✅ Shared RAM
- ✅ Unlimited connections
- ⚠️ No backups (manual export recommended)

### Cloudinary Free Tier
- ✅ 25GB storage
- ✅ 25GB bandwidth/month
- ✅ 25,000 transformations/month
- ✅ Image optimization

---

## 🔐 Security Best Practices

1. **Never commit .env files**
   ```bash
   # Verify .gitignore includes
   .env
   .env.local
   .env.production
   ```

2. **Use strong JWT secret**
   ```bash
   # Generate secure secret
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```

3. **Restrict MongoDB IP access** (after testing)
   - Get Render's outbound IPs from dashboard
   - Update MongoDB Atlas network access

4. **Enable rate limiting** (add to server.js):
   ```bash
   npm install express-rate-limit
   ```
   ```javascript
   const rateLimit = require('express-rate-limit');
   
   const limiter = rateLimit({
     windowMs: 15 * 60 * 1000, // 15 minutes
     max: 100 // limit each IP to 100 requests per windowMs
   });
   
   app.use('/api/', limiter);
   ```

---

## 🔄 Continuous Deployment

Render automatically redeploys when you push to GitHub:
```bash
# Make changes
git add .
git commit -m "Update feature"
git push origin main

# Render will auto-deploy in ~5 minutes
```

---

## 📱 Connect Frontend

Update frontend API base URL:
```javascript
// frontend/src/utils/api.js
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'https://qelemtech-api.onrender.com/api'
});
```

Add to frontend `.env`:
```
REACT_APP_API_URL=https://qelemtech-api.onrender.com/api
```

---

## 🎯 Next Steps

1. ✅ Migrate database to Atlas
2. ✅ Setup Cloudinary
3. ✅ Deploy to Render
4. ✅ Test all endpoints
5. ✅ Update frontend API URL
6. ✅ Deploy frontend (Vercel/Netlify)
7. ✅ Update CORS with frontend URL
8. ✅ Monitor and optimize

---

## 📞 Support Resources

- **Render Docs**: [render.com/docs](https://render.com/docs)
- **MongoDB Atlas**: [docs.atlas.mongodb.com](https://docs.atlas.mongodb.com)
- **Cloudinary**: [cloudinary.com/documentation](https://cloudinary.com/documentation)

Your backend is ready for production! 🚀
