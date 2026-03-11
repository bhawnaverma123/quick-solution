# Render Deployment Guide

## Backend Deployment Steps:

1. **Create Render Account**
   - Go to https://render.com and sign up

2. **Create New Web Service**
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Select the Quick-Solution repo

3. **Configure Service**
   - **Name**: quick-response-backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`

4. **Environment Variables**
   Add these in Render dashboard:
   ```
   GROQ_API_KEY=your_groq_api_key
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

5. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Note the service URL (e.g., https://quick-response-backend.onrender.com)

## Frontend Deployment Steps:

1. **Create Vercel Account**
   - Go to https://vercel.com and sign up

2. **Deploy from GitHub**
   - Click "New Project"
   - Import your GitHub repository
   - Configure project:
     - **Framework Preset**: Next.js
     - **Root Directory**: frontend
     - **Build Command**: npm run build
     - **Output Directory**: .next

3. **Environment Variables** (if needed)
   - Add any frontend environment variables

4. **Deploy**
   - Click "Deploy"
   - Wait for deployment to complete
   - Note the deployment URL

## Post-Deployment Configuration

Update the frontend API calls to use the production backend URL:
- Change `http://localhost:3001` to your Render service URL in `frontend/app/page.tsx`