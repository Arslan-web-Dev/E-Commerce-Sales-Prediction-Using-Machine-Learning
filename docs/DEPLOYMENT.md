# Deployment Guide

Complete guide for deploying the E-Commerce Sales Prediction application using free cloud services.

## 📋 Overview

This guide covers deployment of:
- **Frontend**: Vercel (Free)
- **Backend**: Replit (Free)
- **Database**: MongoDB Atlas (Free Tier)

## 🗄️ Step 1: MongoDB Atlas Setup

### 1.1 Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account
3. Verify your email address

### 1.2 Create a Cluster

1. Click "Build a Database"
2. Select "Shared" (Free tier)
3. Choose a cloud provider (AWS, GCP, or Azure)
4. Select a region closest to your users
5. Name your cluster (e.g., "ecommerce-cluster")
6. Click "Create"

### 1.3 Create Database User

1. Go to "Database Access" in the left sidebar
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter username (e.g., "ecommerce_user")
5. Create a strong password (save this!)
6. Select "Read and write to any database"
7. Click "Add User"

### 1.4 Whitelist IP Address

1. Go to "Network Access" in the left sidebar
2. Click "Add IP Address"
3. Select "Allow Access from Anywhere" (0.0.0.0/0)
4. Click "Confirm"

### 1.5 Get Connection String

1. Go to "Database" in the left sidebar
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Select driver: "Python" and version: "3.6 or later"
5. Copy the connection string

**Connection String Format:**
```
mongodb+srv://ecommerce_user:password@cluster.mongodb.net/ecommerce_sales?retryWrites=true&w=majority
```

Replace `password` with your actual password.

## 🔧 Step 2: Backend Deployment (Replit)

### 2.1 Create Replit Account

1. Go to [Replit](https://replit.com)
2. Sign up for a free account
3. Verify your email

### 2.2 Create New Repl

1. Click "+ Create Repl"
2. Select template: "Python"
3. Name it: "ecommerce-sales-backend"
4. Click "Create Repl"

### 2.3 Upload Backend Files

Upload the following files from your `backend/` folder:
- `app.py`
- `requirements.txt`
- `.env` (with your MongoDB URI)

**To upload files:**
1. Click "Upload File" in the file tree
2. Select the files from your computer
3. Or copy-paste the content into new files

### 2.4 Upload ML Model Files

Create a `models/` folder in Replit and upload:
- `sales_prediction_model.pkl`
- `scaler.pkl`
- `label_encoders.pkl`
- `feature_cols.pkl`
- `model_metadata.pkl`

### 2.5 Install Dependencies

In the Replit shell, run:
```bash
pip install flask flask-cors pandas numpy scikit-learn joblib pymongo python-dotenv
```

### 2.6 Configure Environment Variables

1. Click the "Secrets" (lock icon) in the left sidebar
2. Add a new secret:
   - Key: `MONGO_URI`
   - Value: Your MongoDB connection string
3. Click "Add Secret"

### 2.7 Run the Backend

1. In the shell, run:
```bash
python app.py
```

2. Wait for the server to start
3. You'll see: "Running on http://0.0.0.0:5000"

### 2.8 Get Backend URL

1. Click the "Webview" button in the top right
2. Copy the URL (e.g., `https://ecommerce-sales-backend.username.replit.co`)
3. Save this URL for frontend configuration

**Note:** The backend URL will be different from the shell URL. Use the Webview URL.

## 🎨 Step 3: Frontend Deployment (Vercel)

### 3.1 Create Vercel Account

1. Go to [Vercel](https://vercel.com)
2. Sign up with GitHub (recommended)
3. Verify your email

### 3.2 Push Frontend to GitHub

1. Create a new GitHub repository
2. Initialize git in your `frontend/` folder:
```bash
cd frontend
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/username/ecommerce-frontend.git
git push -u origin main
```

### 3.3 Deploy to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project settings:
   - **Framework Preset**: Create React App
   - **Root Directory**: `./`
   - **Build Command**: `npm run build`
   - **Output Directory**: `build`
5. Click "Deploy"

### 3.4 Configure Environment Variables

1. After deployment, go to project settings
2. Click "Environment Variables"
3. Add variable:
   - Key: `REACT_APP_API_URL`
   - Value: Your Replit backend URL
4. Click "Save"
5. Redeploy the project

### 3.5 Get Frontend URL

1. After deployment, Vercel will provide a URL
2. It will look like: `https://ecommerce-frontend.vercel.app`
3. Save this URL

## 🔗 Step 4: Update API Configuration

### 4.1 Update Frontend API URL

In your frontend code, ensure the API URL is configured:

**Option 1: Using Environment Variable (Recommended)**
```javascript
// frontend/src/services/api.js
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';
```

**Option 2: Hardcoded (Not Recommended for Production)**
```javascript
const API_BASE_URL = 'https://your-backend-url.replit.co';
```

### 4.2 Test the Connection

1. Open your deployed frontend URL
2. Navigate to the Prediction page
3. Try making a prediction
4. Check if it works correctly

## ✅ Step 5: Verification

### Test Backend API

```bash
curl https://your-backend-url.replit.co/
```

Expected response:
```json
{
  "message": "E-Commerce Sales Prediction API",
  "version": "1.0.0",
  "endpoints": { ... }
}
```

### Test Prediction Endpoint

```bash
curl -X POST https://your-backend-url.replit.co/predict \
  -H "Content-Type: application/json" \
  -d '{"product_category":"Electronics","quantity":5,"price":299.99,"discount":10,"region":"North","month":6,"shipping_cost":15}'
```

### Test Frontend

1. Open your Vercel URL
2. Navigate through all pages
3. Test the prediction feature
4. Verify charts are loading

## 🛠️ Troubleshooting

### Backend Issues

**Issue: MongoDB Connection Error**
- Solution: Verify your connection string is correct
- Check IP whitelist includes 0.0.0.0/0
- Ensure database user has correct permissions

**Issue: Model Loading Error**
- Solution: Ensure all model files are uploaded to Replit
- Check file paths in `app.py`
- Verify model files are not corrupted

**Issue: CORS Error**
- Solution: Ensure Flask-CORS is installed
- Check CORS configuration in `app.py`

### Frontend Issues

**Issue: API Connection Error**
- Solution: Verify REACT_APP_API_URL is set correctly
- Check backend is running
- Ensure backend URL is accessible

**Issue: Build Error**
- Solution: Clear cache and redeploy
- Check package.json dependencies
- Verify Node.js version

**Issue: Charts Not Loading**
- Solution: Check Recharts installation
- Verify API data format
- Check browser console for errors

### Database Issues

**Issue: Data Not Saving**
- Solution: Check MongoDB connection
- Verify database permissions
- Check collection names

## 📊 Monitoring

### Backend Monitoring (Replit)

- View logs in the Replit shell
- Check console for errors
- Monitor API response times

### Frontend Monitoring (Vercel)

- Go to Vercel Dashboard
- View deployment logs
- Check analytics for performance

### Database Monitoring (MongoDB Atlas)

- Go to MongoDB Atlas Dashboard
- View cluster metrics
- Check data usage
- Monitor query performance

## 🔒 Security Best Practices

1. **Never commit sensitive data**
   - Don't commit `.env` files
   - Use environment variables
   - Rotate passwords regularly

2. **Use HTTPS**
   - Vercel provides HTTPS by default
   - Replit provides HTTPS by default
   - MongoDB Atlas uses TLS

3. **Limit API Access**
   - Implement rate limiting
   - Add authentication if needed
   - Validate all inputs

4. **Regular Backups**
   - MongoDB Atlas provides automated backups
   - Export data regularly
   - Keep model files backed up

## 🚀 Scaling

### When to Scale Up

- High traffic (>1000 requests/day)
- Large dataset (>1GB)
- Complex ML models
- Real-time requirements

### Scaling Options

**Backend:**
- Upgrade Replit plan
- Move to AWS/GCP/Azure
- Use serverless functions

**Database:**
- Upgrade MongoDB Atlas tier
- Implement caching (Redis)
- Use read replicas

**Frontend:**
- Vercel scales automatically
- Use CDN for static assets
- Implement lazy loading

## 📝 Maintenance

### Regular Tasks

- Update dependencies monthly
- Monitor error logs
- Backup database weekly
- Test all features regularly
- Update documentation

### Updates

- **Frontend**: Push to GitHub, Vercel auto-deploys
- **Backend**: Update files in Replit, restart server
- **Database**: Use MongoDB Atlas interface

## 🎯 Cost Summary

| Service | Tier | Cost |
|---------|------|------|
| Vercel | Hobby (Free) | $0/month |
| Replit | Hacker (Free) | $0/month |
| MongoDB Atlas | M0 (Free) | $0/month |
| **Total** | | **$0/month** |

## 📚 Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Replit Documentation](https://docs.replit.com)
- [MongoDB Atlas Documentation](https://docs.atlas.mongodb.com)
- [Flask Deployment Guide](https://flask.palletsprojects.com/en/latest/deploying/)

---

**Need Help?** Check the main README.md or create an issue in the repository.
