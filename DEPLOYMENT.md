# Deployment Guide

This guide covers deploying the Developer Tools Hub to production.

## Prerequisites

- Git repository (GitHub, GitLab, or Bitbucket)
- Node.js 18+ installed locally for testing
- Accounts on Vercel (frontend) and Railway or Render (backend)

## Frontend Deployment (Vercel)

### Option 1: Using Vercel Dashboard

1. **Push to Git**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your Git repository
   - Select the `frontend` directory as the root directory
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`

3. **Configure Environment Variables**
   Add the following environment variable in Vercel:
   ```
   VITE_API_URL=https://your-backend-url.railway.app/api
   ```

4. **Deploy**
   - Click "Deploy"
   - Your frontend will be live at `https://your-project.vercel.app`

### Option 2: Using Vercel CLI

```bash
cd frontend
npm install -g vercel
vercel login
vercel --prod
```

## Backend Deployment

### Option A: Railway

1. **Install Railway CLI**
   ```bash
   npm install -g @railway/cli
   ```

2. **Login and Initialize**
   ```bash
   cd backend
   railway login
   railway init
   ```

3. **Set Environment Variables**
   ```bash
   railway variables set NODE_ENV=production
   railway variables set PORT=3300
   railway variables set FRONTEND_URL=https://your-frontend.vercel.app
   ```

4. **Deploy**
   ```bash
   railway up
   ```

5. **Get Your URL**
   ```bash
   railway domain
   ```
   Copy this URL and update your frontend's `VITE_API_URL` in Vercel.

### Option B: Render

1. **Create New Web Service**
   - Go to [render.com](https://render.com)
   - Click "New" → "Web Service"
   - Connect your Git repository
   - Configure:
     - Name: `developer-tools-hub-api`
     - Root Directory: `backend`
     - Environment: `Node`
     - Build Command: `npm install && npm run build`
     - Start Command: `npm start`

2. **Set Environment Variables**
   Add these in the Render dashboard:
   ```
   NODE_ENV=production
   PORT=3300
   FRONTEND_URL=https://your-frontend.vercel.app
   ```

3. **Deploy**
   - Click "Create Web Service"
   - Wait for deployment to complete
   - Copy your backend URL (e.g., `https://your-service.onrender.com`)
   - Update `VITE_API_URL` in Vercel with this URL + `/api`

## Post-Deployment Steps

1. **Update CORS Settings**
   - Ensure your backend's `FRONTEND_URL` environment variable matches your Vercel deployment URL

2. **Test All Endpoints**
   Visit your frontend and test:
   - JSON Formatter (format, minify, validate)
   - SQL Formatter
   - API Response Visualizer
   - Base64 Encoder/Decoder
   - Dark mode toggle

3. **Monitor Logs**
   - **Vercel**: Dashboard → Your Project → Deployments → Logs
   - **Railway**: `railway logs`
   - **Render**: Dashboard → Your Service → Logs

## Troubleshooting

### CORS Errors
- Verify `FRONTEND_URL` in backend matches your Vercel URL exactly
- Check that CORS is enabled in `backend/src/index.ts`

### API Not Found (404)
- Ensure `VITE_API_URL` includes `/api` at the end
- Verify backend is running: visit `https://your-backend-url/api/health`

### Build Failures

**Frontend:**
- Check all dependencies are in `package.json`
- Ensure `tsconfig.json` is properly configured
- Verify all imports are correct

**Backend:**
- Ensure TypeScript builds successfully: `npm run build`
- Check for missing dependencies
- Verify environment variables are set

### Environment Variables Not Working
- Frontend: Must start with `VITE_` prefix
- Backend: Use exact names from `.env.example`
- Redeploy after changing environment variables

## Custom Domain (Optional)

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Update DNS records as instructed

### Railway/Render
1. Go to Settings → Networking → Custom Domains
2. Add your custom domain
3. Update DNS records

## Continuous Deployment

Both Vercel and Railway/Render support automatic deployments:

- **Vercel**: Automatically deploys on push to `main` branch
- **Railway/Render**: Automatically deploys on push to connected branch

To disable auto-deploy, configure it in the respective dashboard settings.

## Monitoring and Analytics

Consider adding:
- **Vercel Analytics**: Built-in analytics for frontend
- **Sentry**: Error tracking for both frontend and backend
- **LogRocket**: Session replay and monitoring
- **Google Analytics**: User behavior tracking

## Scaling Considerations

- **Vercel**: Automatically scales, check pricing for bandwidth limits
- **Railway**: Scales based on your plan
- **Render**: Choose appropriate instance type for traffic

## Security Best Practices

1. Never commit `.env` files
2. Use environment variables for all sensitive data
3. Keep dependencies updated: `npm audit` and `npm update`
4. Enable HTTPS (automatic on Vercel/Railway/Render)
5. Implement rate limiting for production (optional)

## Backup Strategy

- Source code: Git repository
- Database (if added): Regular backups via platform
- Environment variables: Document in secure location

---

## Quick Reference

### Frontend (Vercel)
- Dashboard: https://vercel.com/dashboard
- CLI: `vercel --prod`
- Logs: Dashboard → Project → Deployments → Logs

### Backend (Railway)
- Dashboard: https://railway.app/dashboard
- CLI: `railway logs`, `railway up`
- Logs: `railway logs` or dashboard

### Backend (Render)
- Dashboard: https://dashboard.render.com
- Logs: Dashboard → Service → Logs
- Manual Deploy: Dashboard → Service → Manual Deploy
