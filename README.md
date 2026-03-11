<<<<<<< HEAD
# quick-solution
=======
# Quick-Response Tool

A secure, containerized application for generating AI-powered summaries from sales data files and delivering them via email.

## Features

- Upload CSV or Excel files
- AI-generated professional summaries using Groq LLM
- Email delivery of summaries
- Real-time feedback in the UI
- Secured API with CORS and Helmet
- Swagger/OpenAPI documentation
- Containerized with Docker
- CI/CD with GitHub Actions

## Local Development Setup

1. **Clone and navigate to the repository**
   ```bash
   cd Quick-Solution
   ```

2. **Set up environment variables**
   ```bash
   cp backend/.env.example backend/.env
   ```
   Edit `backend/.env` and add your:
   - `GROQ_API_KEY`: Get from [Groq Console](https://console.groq.com/)
   - `EMAIL_USER`: Your email address
   - `EMAIL_PASS`: Your email app password (for Gmail, enable 2FA and create app password)

3. **Run with Docker (Recommended)**
   ```bash
   docker-compose up --build
   ```
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - API Docs: http://localhost:3001/api-docs

4. **Or run manually**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm install
   npm run dev

   # Terminal 2 - Frontend
   cd frontend
   npm install
   npm run dev
   ```

## Deployment

### Frontend (Vercel)
1. Push code to GitHub
2. Connect repository to [Vercel](https://vercel.com)
3. Deploy automatically on push to main

### Backend (Render)
1. Create new Web Service on [Render](https://render.com)
2. Connect GitHub repository
3. Set environment variables in Render dashboard
4. Deploy

## Files Overview

- `frontend/` - Next.js React application
- `backend/` - Node.js Express API server
- `docker-compose.yml` - Local development orchestration
- `.github/workflows/` - CI/CD pipeline
- `sample-data.csv` - Test data file
- `start.sh` - Local development script
- `deploy.sh` - Production deployment script
- `DEPLOYMENT.md` - Detailed deployment guide

## Troubleshooting

### PowerShell Execution Policy
If you see "running scripts is disabled" error:
```powershell
# Run as Administrator
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Docker Issues
- Install Docker Desktop from https://www.docker.com/products/docker-desktop
- Ensure Docker Compose is available (comes with Docker Desktop)
- Restart PowerShell after installation

### Environment Variables
- Copy `backend/.env.example` to `backend/.env`
- Fill in your actual API keys and email credentials
- Never commit `.env` to version control

## Deployment Checklist

- [ ] Set up Groq API key
- [ ] Configure email service
- [ ] Test locally with Docker
- [ ] Deploy frontend to Vercel
- [ ] Deploy backend to Render
- [ ] Update frontend API URLs for production
>>>>>>> fddb81c (commit)
