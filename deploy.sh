#!/bin/bash

# Deployment script for production
echo "Deploying Quick-Response Tool..."

# Frontend deployment (Vercel)
echo "Deploying frontend to Vercel..."
cd frontend
vercel --prod

# Backend deployment (Render)
echo "Backend ready for Render deployment"
echo "1. Push code to GitHub"
echo "2. Create Render Web Service"
echo "3. Set environment variables:"
echo "   - GROQ_API_KEY"
echo "   - EMAIL_USER"
echo "   - EMAIL_PASS"
echo "4. Deploy from GitHub"