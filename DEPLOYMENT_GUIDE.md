# Deployment Guide - LocalCart Platform

## 🚀 Complete Deployment Walkthrough

This guide will walk you through deploying LocalCart to production using 100% free services.

---

## 📋 Prerequisites

Before starting, create accounts on:
- [Neon](https://neon.tech) - PostgreSQL database
- [Cloudinary](https://cloudinary.com) - Image storage
- [Render](https://render.com) - Backend hosting
- [Vercel](https://vercel.com) - Frontend hosting
- [GitHub](https://github.com) - Code repository

---

## Step 1: Setup GitHub Repository

```bash
cd "d:\Projects\Ecommerce Website"
git init
git add .
git commit -m "Initial commit: LocalCart platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/localcart.git
git push -u origin main
```

---

## Step 2: Deploy Database (Neon)

### 2.1 Create Neon Project
1. Go to https://neon.tech
2. Sign up / Log in
3. Click "Create Project"
4. Name: `localcart-db`
5. Region: Choose closest to you
6. Click "Create Project"

### 2.2 Run Database Schema
1. In Neon dashboard, click "SQL Editor"
2. Copy contents of `database/schema.sql`
3. Paste and execute
4. Verify tables created successfully

### 2.3 Get Connection String
1. In Neon dashboard, click "Connection Details"
2. Copy the connection string (looks like):
   ```
   postgresql://username:password@ep-xxx.region.aws.neon.tech/dbname?sslmode=require
   ```
3. Save this for later

---

## Step 3: Setup Cloudinary

### 3.1 Create Account
1. Go to https://cloudinary.com
2. Sign up for free account
3. Verify email

### 3.2 Get API Credentials
1. Go to Dashboard
2. Note down:
   - **Cloud Name**: `dxxxxxxx`
   - **API Key**: `123456789012345`
   - **API Secret**: `xxxxxxxxxxxxxxxxxxx`
3. Save these for later

---

## Step 4: Deploy Backend (Render)

### 4.1 Create Web Service
1. Go to https://render.com
2. Sign up / Log in
3. Click "New +" → "Web Service"
4. Connect your GitHub repository
5. Select `localcart` repository

### 4.2 Configure Service
- **Name**: `localcart-api`
- **Region**: Choose closest to you
- **Branch**: `main`
- **Root Directory**: `backend`
- **Runtime**: `Python 3`
- **Build Command**: `pip install -r requirements.txt`
- **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`

### 4.3 Add Environment Variables
Click "Advanced" → "Add Environment Variable":

```
DATABASE_URL=<your-neon-connection-string>
SECRET_KEY=<generate-random-string-here>
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
CLOUDINARY_CLOUD_NAME=<your-cloudinary-cloud-name>
CLOUDINARY_API_KEY=<your-cloudinary-api-key>
CLOUDINARY_API_SECRET=<your-cloudinary-api-secret>
FRONTEND_URL=https://localcart.vercel.app
```

**Generate SECRET_KEY**:
```python
import secrets
print(secrets.token_urlsafe(32))
```

### 4.4 Deploy
1. Click "Create Web Service"
2. Wait for deployment (5-10 minutes)
3. Note your backend URL: `https://localcart-api.onrender.com`

### 4.5 Test Backend
Visit: `https://localcart-api.onrender.com/docs`
- Should see Swagger UI
- Test `/health` endpoint

---

## Step 5: Deploy Frontend (Vercel)

### 5.1 Update Environment Variable
1. Edit `frontend/.env`:
   ```
   VITE_API_URL=https://localcart-api.onrender.com
   ```
2. Commit and push:
   ```bash
   git add frontend/.env
   git commit -m "Update API URL for production"
   git push
   ```

### 5.2 Deploy to Vercel
1. Go to https://vercel.com
2. Sign up / Log in with GitHub
3. Click "Add New..." → "Project"
4. Import `localcart` repository
5. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### 5.3 Add Environment Variable
- Click "Environment Variables"
- Add:
  ```
  VITE_API_URL=https://localcart-api.onrender.com
  ```

### 5.4 Deploy
1. Click "Deploy"
2. Wait for deployment (2-3 minutes)
3. Your site will be live at: `https://localcart.vercel.app`

---

## Step 6: Update CORS Settings

### 6.1 Update Backend CORS
1. Go to Render dashboard
2. Select `localcart-api` service
3. Update `FRONTEND_URL` environment variable:
   ```
   FRONTEND_URL=https://localcart.vercel.app
   ```
4. Redeploy service

---

## Step 7: Create Admin User

### 7.1 Via API
1. Go to `https://localcart-api.onrender.com/docs`
2. Use `/auth/register` endpoint
3. Register with:
   ```json
   {
     "name": "Admin User",
     "email": "admin@localcart.com",
     "password": "admin123",
     "role": "buyer"
   }
   ```

### 7.2 Update Role in Database
1. Go to Neon SQL Editor
2. Run:
   ```sql
   UPDATE users 
   SET role = 'admin' 
   WHERE email = 'admin@localcart.com';
   ```

---

## Step 8: Add Sample Products

### 8.1 Create Seller Account
1. Visit your Vercel site
2. Register as seller
3. Provide shop name and description

### 8.2 Add Products
1. Login as seller
2. Go to Seller Dashboard
3. Add products using images from:
   - Unsplash: https://unsplash.com
   - Pexels: https://pexels.com
4. Use direct image URLs or upload to Cloudinary

### 8.3 Sample Product Template
```
Name: Wireless Headphones
Description: Premium noise-cancelling wireless headphones with 30-hour battery life
Price: 199.99
Stock: 25
Category: Electronics
Image URL: https://images.unsplash.com/photo-...
```

---

## ✅ Verification Checklist

### Backend
- [ ] API accessible at Render URL
- [ ] Swagger docs working
- [ ] Database connection successful
- [ ] Authentication endpoints working
- [ ] Product endpoints working
- [ ] Image upload working

### Frontend
- [ ] Site accessible at Vercel URL
- [ ] Login/Register working
- [ ] Products displaying
- [ ] Cart functionality working
- [ ] Checkout working
- [ ] Seller dashboard accessible
- [ ] Admin panel accessible

### Integration
- [ ] Frontend can call backend APIs
- [ ] CORS configured correctly
- [ ] Images loading from Cloudinary
- [ ] JWT authentication working
- [ ] Orders being created successfully

---

## 🐛 Troubleshooting

### Issue: CORS Error
**Solution**: Verify `FRONTEND_URL` in Render matches your Vercel URL exactly

### Issue: Database Connection Failed
**Solution**: Check `DATABASE_URL` format includes `?sslmode=require`

### Issue: Images Not Uploading
**Solution**: Verify Cloudinary credentials are correct

### Issue: 502 Bad Gateway on Render
**Solution**: Check logs in Render dashboard, ensure all dependencies installed

### Issue: Build Failed on Vercel
**Solution**: Ensure `VITE_API_URL` is set in environment variables

---

## 📊 Monitoring & Maintenance

### Render (Backend)
- Free tier: 750 hours/month
- Sleeps after 15 min inactivity
- First request may be slow (cold start)

### Vercel (Frontend)
- Unlimited deployments
- Automatic HTTPS
- Global CDN

### Neon (Database)
- Free tier: 3GB storage
- Automatic backups
- Connection pooling

---

## 🎉 Success!

Your LocalCart platform is now live and accessible worldwide!

**URLs**:
- Frontend: `https://localcart.vercel.app`
- Backend API: `https://localcart-api.onrender.com`
- API Docs: `https://localcart-api.onrender.com/docs`

**Next Steps**:
1. Share with friends and family
2. Add more products
3. Test all features
4. Gather feedback
5. Iterate and improve!

---

**Need Help?** Check the logs in Render and Vercel dashboards for detailed error messages.
