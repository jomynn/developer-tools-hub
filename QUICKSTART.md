# Quick Start Guide

Get the Developer Tools Hub running locally in 5 minutes!

## Prerequisites

- Node.js 18 or higher
- npm or yarn

## Steps

### 1. Install Dependencies

```bash
# Install all dependencies (frontend, backend, and root)
npm install
```

### 2. Set Up Environment Variables

```bash
# Backend environment
cp backend/.env.example backend/.env

# Frontend environment (optional - has defaults)
cp frontend/.env.example frontend/.env
```

### 3. Start Development Servers

```bash
# Start both frontend and backend simultaneously
npm run dev
```

This will start:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3300

### 4. Open Your Browser

Navigate to http://localhost:5173 and you'll see the Developer Tools Hub homepage with 4 tools:

1. **JSON Formatter** - Format, minify, and validate JSON
2. **SQL Formatter** - Format SQL queries
3. **API Response Visualizer** - Interactive tree view for JSON/XML
4. **Base64 Encoder/Decoder** - Encode and decode Base64

## Features to Try

### Dark Mode
- Click the moon/sun icon in the header to toggle dark mode
- Your preference is saved in localStorage

### Keyboard Shortcuts
- Press `Ctrl+Enter` (or `Cmd+Enter` on Mac) in any tool to process input
- Works in all text areas across all tools

### Copy to Clipboard
- Every tool has a "Copy" button for the output
- Visual confirmation when text is copied

### Interactive Tree View (API Visualizer)
- Expand/collapse nodes by clicking the arrows
- Hover over any item to see "Copy path" button
- Shows data types with color coding

## Project Structure

```
developer-tools-hub/
├── frontend/          # React + TypeScript + Tailwind
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Tool pages
│   │   ├── utils/        # Helper functions
│   │   └── styles/       # Global styles
│   └── package.json
├── backend/           # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── controllers/  # Business logic
│   │   ├── routes/       # API endpoints
│   │   └── utils/        # Helper functions
│   └── package.json
└── package.json       # Root package (monorepo)
```

## Available Scripts

### Root Level
- `npm run dev` - Start both frontend and backend
- `npm run dev:frontend` - Start only frontend
- `npm run dev:backend` - Start only backend
- `npm run build` - Build both projects

### Frontend Only
```bash
cd frontend
npm run dev      # Start dev server
npm run build    # Build for production
npm run preview  # Preview production build
```

### Backend Only
```bash
cd backend
npm run dev      # Start with hot reload
npm run build    # Compile TypeScript
npm start        # Start production server
```

## Testing the API Directly

You can test the backend API endpoints directly:

```bash
# Health check
curl http://localhost:3300/api/health

# Format JSON
curl -X POST http://localhost:3300/api/format-json \
  -H "Content-Type: application/json" \
  -d '{"json": "{\"name\": \"John\"}", "action": "format"}'

# Format SQL
curl -X POST http://localhost:3300/api/format-sql \
  -H "Content-Type: application/json" \
  -d '{"sql": "select * from users where id=1"}'

# Encode Base64
curl -X POST http://localhost:3300/api/base64 \
  -H "Content-Type: application/json" \
  -d '{"text": "Hello World", "action": "encode"}'
```

## Common Issues

### Port Already in Use

If port 5173 or 3300 is already in use:

**Frontend:**
Edit `frontend/vite.config.ts` and change the port:
```typescript
server: {
  port: 5174, // Change to any available port
}
```

**Backend:**
Edit `backend/.env` and change the PORT:
```
PORT=3001
```

### Module Not Found

If you see module not found errors:
```bash
# Clean install
rm -rf node_modules frontend/node_modules backend/node_modules
npm install
```

### TypeScript Errors

Check for TypeScript errors:
```bash
# Frontend
cd frontend && npm run type-check

# Backend
cd backend && npm run type-check
```

## Next Steps

1. **Customize the tools** - Add new features or modify existing ones
2. **Deploy to production** - See `DEPLOYMENT.md` for detailed instructions
3. **Contribute** - See `CONTRIBUTING.md` for guidelines

## Need Help?

- Check `README.md` for detailed documentation
- See `DEPLOYMENT.md` for deployment instructions
- Read `CONTRIBUTING.md` for development guidelines
- Open an issue on GitHub for bugs or feature requests

## Architecture Overview

### Frontend
- **Framework**: React 18
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **State Management**: React Hooks (useState)

### Backend
- **Runtime**: Node.js
- **Framework**: Express
- **Language**: TypeScript
- **Features**: CORS, Helmet (security), Error handling

### Communication
- Frontend makes HTTP requests to backend via Axios
- Backend returns JSON responses
- CORS enabled for local development

---

**Ready to code?** Run `npm run dev` and start building! 🚀
