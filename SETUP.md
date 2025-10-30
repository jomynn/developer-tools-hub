# 📖 Complete Setup Guide

This guide will walk you through setting up the Developer Tools Hub project step by step, from installation to running the application.

---

## 📋 Table of Contents

1. [Prerequisites](#-prerequisites)
2. [Installation](#-installation)
3. [Configuration](#-configuration)
4. [Running the Application](#-running-the-application)
5. [Building for Production](#-building-for-production)
6. [Troubleshooting](#-troubleshooting)
7. [IDE Setup](#-ide-setup)
8. [Next Steps](#-next-steps)

---

## ✅ Prerequisites

### Required Software

Before starting, ensure you have the following installed on your computer:

#### 1. **Node.js** (v18 or higher)

**Check if installed:**
```bash
node --version
```

**Install Node.js:**
- **Windows/Mac**: Download from [nodejs.org](https://nodejs.org/)
- **Mac (Homebrew)**: `brew install node`
- **Linux (Ubuntu)**:
  ```bash
  curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
  sudo apt-get install -y nodejs
  ```

#### 2. **npm** (comes with Node.js)

**Check if installed:**
```bash
npm --version
```

Should be v9.x or higher.

#### 3. **Git**

**Check if installed:**
```bash
git --version
```

**Install Git:**
- **Windows**: Download from [git-scm.com](https://git-scm.com/)
- **Mac (Homebrew)**: `brew install git`
- **Linux (Ubuntu)**: `sudo apt-get install git`

### Optional Tools

- **VS Code**: Recommended code editor - [Download](https://code.visualstudio.com/)
- **Terminal**: Use VS Code's integrated terminal or your preferred terminal

---

## 📥 Installation

### Step 1: Clone the Repository

Open your terminal and run:

```bash
# Navigate to where you want to store the project
cd ~/Documents  # or any directory you prefer

# Clone the repository
git clone https://github.com/YOUR_USERNAME/developer-tools-hub.git

# Navigate into the project
cd developer-tools-hub
```

**Verify the structure:**
```bash
ls -la
```

You should see:
```
frontend/
backend/
package.json
README.md
...
```

### Step 2: Install Dependencies

The project uses a monorepo structure. Install all dependencies at once:

```bash
npm install
```

This command will:
- Install root dependencies
- Install frontend dependencies
- Install backend dependencies

**Expected output:**
```
added XXX packages, and audited XXX packages in Xs
```

**Verify installation:**
```bash
# Check frontend dependencies
cd frontend && npm list --depth=0

# Check backend dependencies
cd ../backend && npm list --depth=0

# Go back to root
cd ..
```

---

## ⚙️ Configuration

### Backend Configuration

#### 1. Create Environment File

```bash
cd backend
cp .env.example .env
```

#### 2. Edit `.env` File

Open `backend/.env` in your text editor:

```env
# Server Configuration
PORT=3300
NODE_ENV=development

# CORS Configuration
FRONTEND_URL=http://localhost:5173

# Optional: Analytics
ENABLE_ANALYTICS=false
```

**Configuration Options:**

- `PORT`: Backend server port (default: 3300)
- `NODE_ENV`: Environment (development/production)
- `FRONTEND_URL`: Frontend URL for CORS (default: http://localhost:5173)
- `ENABLE_ANALYTICS`: Enable/disable analytics (default: false)

### Frontend Configuration

#### 1. Create Environment File

```bash
cd ../frontend
cp .env.example .env
```

#### 2. Edit `.env` File

Open `frontend/.env` in your text editor:

```env
# API Configuration
VITE_API_URL=http://localhost:3300/api
```

**Configuration Options:**

- `VITE_API_URL`: Backend API URL (default: http://localhost:3300/api)

**Note**: Environment variables in Vite must be prefixed with `VITE_`

---

## 🚀 Running the Application

### Option 1: Run Both Frontend and Backend (Recommended)

From the **root directory**:

```bash
npm run dev
```

This will start:
- **Backend**: http://localhost:3300
- **Frontend**: http://localhost:5173

**Expected output:**
```
> developer-tools-hub@1.0.0 dev
> concurrently "npm run dev:backend" "npm run dev:frontend"

[backend] 🚀 Server is running on port 3300
[backend] 📝 Environment: development
[backend] 🌐 CORS enabled for: http://localhost:5173
[frontend] VITE v5.x.x ready in XXX ms
[frontend] ➜  Local:   http://localhost:5173/
```

### Option 2: Run Frontend and Backend Separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### Accessing the Application

1. Open your browser
2. Navigate to: **http://localhost:5173**
3. You should see the Developer Tools Hub homepage

---

## 🔨 Building for Production

### Build Both Projects

```bash
npm run build
```

### Build Frontend Only

```bash
cd frontend
npm run build
```

**Output**: `frontend/dist/` directory

### Build Backend Only

```bash
cd backend
npm run build
```

**Output**: `backend/dist/` directory

### Preview Production Build

```bash
# Frontend
cd frontend
npm run preview
```

Access at: http://localhost:4173

---

## 🐛 Troubleshooting

### Common Issues and Solutions

#### 1. Port Already in Use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3300
```

**Solution:**

**Find and kill the process:**

**Mac/Linux:**
```bash
# Find process on port 3300
lsof -ti:3300

# Kill the process
kill -9 $(lsof -ti:3300)
```

**Windows:**
```cmd
# Find process
netstat -ano | findstr :3300

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F
```

**Or change the port:**

Edit `backend/.env`:
```env
PORT=3301
```

#### 2. Module Not Found

**Error:**
```
Error: Cannot find module 'xxx'
```

**Solution:**
```bash
# Delete node_modules and reinstall
rm -rf node_modules frontend/node_modules backend/node_modules
npm install
```

#### 3. TypeScript Errors

**Error:**
```
error TS2304: Cannot find name 'xxx'
```

**Solution:**
```bash
# Run type check
cd frontend && npm run type-check
cd ../backend && npm run type-check

# Fix errors shown in output
```

#### 4. CORS Errors in Browser

**Error:**
```
Access to XMLHttpRequest blocked by CORS policy
```

**Solution:**

1. Check `backend/.env` has correct `FRONTEND_URL`
2. Restart backend server
3. Clear browser cache

#### 5. Build Fails

**Error:**
```
Build failed with errors
```

**Solution:**
```bash
# Check for TypeScript errors
npm run type-check

# Check for linting errors
npm run lint  # if you have ESLint configured

# Clean and rebuild
rm -rf dist
npm run build
```

#### 6. Tests Failing

**Solution:**
```bash
# Run tests to see specific failures
npm test

# Update test snapshots if needed
npm test -- -u

# Check test setup
cat frontend/src/test/setup.ts
```

---

## 💻 IDE Setup

### Visual Studio Code (Recommended)

#### 1. Install Recommended Extensions

Open VS Code and install:

- **ESLint**: Linting JavaScript/TypeScript
- **Prettier**: Code formatting
- **Tailwind CSS IntelliSense**: Tailwind CSS autocompletion
- **TypeScript Vue Plugin (Volar)**: Better TypeScript support
- **GitLens**: Git integration

#### 2. Configure VS Code Settings

Create `.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "tailwindCSS.experimental.classRegex": [
    ["cva\\(([^)]*)\\)", "[\"'`]([^\"'`]*).*?[\"'`]"]
  ]
}
```

#### 3. Open Project in VS Code

```bash
code .
```

### Other IDEs

- **WebStorm**: Works out of the box
- **Vim/Neovim**: Use CoC or native LSP
- **Sublime Text**: Install TypeScript and React packages

---

## 🎯 Next Steps

After successful setup:

### 1. Explore the Codebase

```
developer-tools-hub/
├── frontend/src/
│   ├── components/    # React components
│   ├── pages/         # Page components
│   ├── utils/         # Utility functions
│   └── types/         # TypeScript types
├── backend/src/
│   ├── controllers/   # Route controllers
│   ├── routes/        # API routes
│   └── utils/         # Utility functions
```

### 2. Run Tests

```bash
# Frontend tests
cd frontend && npm test

# Backend tests
cd ../backend && npm test
```

### 3. Make Changes

1. Create a new branch: `git checkout -b feature/my-feature`
2. Make your changes
3. Test your changes
4. Commit: `git commit -m "Add my feature"`

### 4. Read Documentation

- **[CONTRIBUTING.md](./CONTRIBUTING.md)** - Contribution guidelines
- **[TESTING.md](./TESTING.md)** - Testing guide
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deployment guide

### 5. Try the Tools

1. Open http://localhost:5173
2. Try the JSON Formatter
3. Test dark mode toggle
4. Try keyboard shortcuts (Ctrl+Enter)

---

## 📊 Verify Installation

Run this checklist to ensure everything is working:

- [ ] Node.js v18+ installed (`node --version`)
- [ ] npm v9+ installed (`npm --version`)
- [ ] Git installed (`git --version`)
- [ ] Project cloned
- [ ] Dependencies installed (`npm install`)
- [ ] Backend starts without errors (`npm run dev:backend`)
- [ ] Frontend starts without errors (`npm run dev:frontend`)
- [ ] Can access http://localhost:5173
- [ ] All tools work (JSON, SQL, API Visualizer, Base64)
- [ ] Tests pass (`npm test`)

---

## 🆘 Getting Help

If you're still having issues:

1. **Check Documentation**: Read [README.md](./README.md)
2. **Search Issues**: [GitHub Issues](https://github.com/YOUR_USERNAME/developer-tools-hub/issues)
3. **Ask Questions**: [GitHub Discussions](https://github.com/YOUR_USERNAME/developer-tools-hub/discussions)
4. **Report Bug**: [Create an Issue](https://github.com/YOUR_USERNAME/developer-tools-hub/issues/new)

---

## 🎉 Success!

If everything is working, you're ready to start developing!

**Happy coding!** 🚀

---

[⬆ Back to README](./README.md)
