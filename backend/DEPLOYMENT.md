# QelemTech Backend - Production Deployment Guide

## Pre-Deployment Checklist

### 1. Environment Configuration
Create a `.env` file with production values:
```env
NODE_ENV=production
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/qelemtech?retryWrites=true&w=majority
JWT_SECRET=your_super_secure_random_string_here
```

**Important**: 
- Use a strong JWT_SECRET (at least 32 random characters)
- Never commit `.env` to version control
- Use MongoDB Atlas or a managed MongoDB service for production

### 2. Database Setup
1. Create a MongoDB Atlas account (free tier available)
2. Create a new cluster
3. Whitelist your server's IP address
4. Create a database user with read/write permissions
5. Get the connection string and add to `MONGO_URI`

### 3. Install Dependencies
```bash
npm install --production
```

### 4. Files to Deploy
**Include:**
- `config/`
- `controllers/`
- `middleware/`
- `models/`
- `routes/`
- `utils/`
- `uploads/` (with .gitkeep)
- `server.js`
- `package.json`
- `package-lock.json`
- `.env` (create on server, don't commit)
- `README.md`
- `API_ENDPOINTS.md`
- `QelemTech_API_Complete.postman_collection.json`

**Exclude:**
- `node_modules/` (install on server)
- `data/` (development seed data)
- `seeder.js` (development only)
- `.env` (create separately on server)
- Old Postman collections

## Deployment Options

### Option 1: Render.com (Recommended - Free Tier)
1. Push code to GitHub
2. Create account on Render.com
3. Create new Web Service
4. Connect GitHub repository
5. Configure:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Add environment variables from .env
6. Deploy

### Option 2: Railway.app
1. Push code to GitHub
2. Create account on Railway.app
3. Create new project from GitHub
4. Add environment variables
5. Deploy automatically

### Option 3: Heroku
1. Install Heroku CLI
2. Login: `heroku login`
3. Create app: `heroku create qelemtech-api`
4. Add MongoDB addon or use Atlas
5. Set env vars: `heroku config:set JWT_SECRET=your_secret`
6. Deploy: `git push heroku main`

### Option 4: VPS (DigitalOcean, AWS EC2, etc.)
1. SSH into server
2. Install Node.js (v18+) and npm
3. Install PM2: `npm install -g pm2`
4. Clone repository
5. Create `.env` file
6. Install dependencies: `npm install --production`
7. Start with PM2: `pm2 start server.js --name qelemtech-api`
8. Setup nginx as reverse proxy
9. Configure SSL with Let's Encrypt

## Post-Deployment

### 1. Create Admin User
Use MongoDB Compass or shell to create first admin:
```javascript
db.users.insertOne({
  username: "admin",
  email: "admin@qelemtech.com",
  password: "$2a$10$...", // Use bcrypt to hash password
  firstName: "Admin",
  lastName: "User",
  role: "admin",
  status: "active",
  createdAt: new Date(),
  updatedAt: new Date()
})
```

Or use the API:
```bash
curl -X POST https://your-domain.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@qelemtech.com",
    "password": "SecurePassword123!",
    "fullName": "Admin User",
    "phoneNumber": "0900000000",
    "educationLevel": "Masters",
    "role": "admin"
  }'
```

Then manually update status to "active" in database.

### 2. Test API
Import `QelemTech_API_Complete.postman_collection.json` into Postman and:
1. Update `baseUrl` variable to your production URL
2. Test login with admin credentials
3. Test public endpoints
4. Test protected endpoints with token

### 3. Monitor Logs
- Render/Railway: Check dashboard logs
- Heroku: `heroku logs --tail`
- VPS with PM2: `pm2 logs qelemtech-api`

### 4. Setup CORS (if needed)
If frontend is on different domain, update `server.js`:
```javascript
const cors = require('cors');
app.use(cors({
  origin: 'https://your-frontend-domain.com',
  credentials: true
}));
```

## Security Checklist

- ✅ JWT_SECRET is strong and random
- ✅ MongoDB connection uses authentication
- ✅ .env file is not in version control
- ✅ HTTPS is enabled (SSL certificate)
- ✅ CORS is properly configured
- ✅ Rate limiting is enabled (add express-rate-limit if needed)
- ✅ Input validation is in place
- ✅ Passwords are hashed with bcrypt
- ✅ File upload size limits are set

## Troubleshooting

### Server won't start
- Check MongoDB connection string
- Verify all environment variables are set
- Check Node.js version (should be 18+)
- Review logs for specific errors

### Database connection fails
- Verify MongoDB Atlas IP whitelist includes server IP
- Check database user credentials
- Ensure connection string is correct
- Test connection with MongoDB Compass

### Authentication not working
- Verify JWT_SECRET is set
- Check token expiration settings
- Ensure Authorization header format: `Bearer <token>`

## Maintenance

### Backup Database
Use MongoDB Atlas automated backups or:
```bash
mongodump --uri="mongodb+srv://..." --out=/backup/$(date +%Y%m%d)
```

### Update Dependencies
```bash
npm update
npm audit fix
```

### Monitor Performance
- Use PM2 monitoring: `pm2 monit`
- Setup error tracking (Sentry, LogRocket)
- Monitor database performance in Atlas

## Support

For issues or questions:
- Check API_ENDPOINTS.md for endpoint documentation
- Review server logs
- Test with Postman collection
- Check MongoDB Atlas logs

---

**Production URL**: Update this with your deployed URL
**API Base**: `https://your-domain.com/api`
**Status**: Ready for deployment ✅
