# 🛠️ Developer Tools Hub

<div align="center">

A beautiful, fast, and modern full-stack web application providing essential developer tools.

[![MIT License](https://img.shields.io/badge/License-MIT-green.svg)](https://choosealicense.com/licenses/mit/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

[Features](#-features) • [Demo](#-demo) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Documentation](#-documentation)

</div>

---

## ✨ Features

### 🔧 Four Powerful Tools

- **JSON Formatter** 📝
  - Format, minify, and validate JSON data
  - Syntax validation with detailed error messages
  - One-click copy to clipboard
  - Beautiful syntax highlighting

- **SQL Formatter** 🗄️
  - Format SQL queries with proper indentation
  - Support for multiple SQL dialects
  - Uppercase keywords for consistency
  - Clean, readable output

- **API Response Visualizer** 🌳
  - Interactive tree view for JSON/XML responses
  - Expand/collapse nodes for easy navigation
  - Copy path to any value
  - Color-coded data types
  - Support for nested structures

- **Base64 Encoder/Decoder** 🔐
  - Encode text to Base64
  - Decode Base64 to text
  - Swap input/output instantly
  - Handle Unicode characters

### 🎨 User Experience

- **🌓 Dark Mode**: Seamless dark/light theme toggle with localStorage persistence
- **⌨️ Keyboard Shortcuts**: Press `Ctrl+Enter` (or `Cmd+Enter` on Mac) to process in any tool
- **📋 Copy to Clipboard**: One-click copy with visual confirmation
- **📱 Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **⚡ Fast Performance**: Lightning-fast processing with optimized algorithms
- **🎯 Clean UI**: Modern, intuitive interface built with Tailwind CSS

## 📸 Screenshots

> **Note**: Add screenshots here after deployment

### Light Mode
![Home Page - Light Mode](./docs/images/home-light.png)
![JSON Formatter - Light Mode](./docs/images/json-formatter-light.png)

### Dark Mode
![Home Page - Dark Mode](./docs/images/home-dark.png)
![API Visualizer - Dark Mode](./docs/images/api-visualizer-dark.png)

---

## 🎬 Demo

🚀 **Live Demo**: [Coming Soon - Add your deployment URL here]

Or run locally in 5 minutes! See [Quick Start](#-quick-start) below.

---

## 🏗️ Tech Stack

### Frontend
- **Framework**: [React 18](https://reactjs.org/) - Modern React with Hooks
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Build Tool**: [Vite](https://vitejs.dev/) - Next-generation frontend tooling
- **HTTP Client**: [Axios](https://axios-http.com/) - Promise-based HTTP client
- **Testing**: [Vitest](https://vitest.dev/) + [React Testing Library](https://testing-library.com/react)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) - JavaScript runtime
- **Framework**: [Express](https://expressjs.com/) - Fast, minimalist web framework
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **SQL Formatter**: [sql-formatter](https://github.com/sql-formatter-org/sql-formatter) - SQL beautifier
- **Security**: [Helmet](https://helmetjs.github.io/) - Security middleware
- **CORS**: [cors](https://github.com/expressjs/cors) - Cross-origin resource sharing
- **Testing**: [Jest](https://jestjs.io/) - JavaScript testing framework

### Development Tools
- **Monorepo**: Organized workspace structure
- **Hot Reload**: Fast development experience
- **ESLint**: Code quality and consistency
- **Prettier**: Code formatting (optional)
- **Git**: Version control

## Project Structure

```
developer-tools-hub/
├── frontend/          # React frontend
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── utils/       # Utility functions
│   │   ├── types/       # TypeScript types
│   │   └── styles/      # Global styles
│   └── package.json
├── backend/           # Express backend
│   ├── src/
│   │   ├── routes/      # API routes
│   │   ├── controllers/ # Route controllers
│   │   ├── utils/       # Utility functions
│   │   ├── types/       # TypeScript types
│   │   └── middleware/  # Express middleware
│   └── package.json
└── package.json       # Root package.json
```

---

## 🚀 Getting Started

### Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 18 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js) or **yarn**
- **Git** - [Download](https://git-scm.com/)

Check your versions:
```bash
node --version  # Should be v18.x or higher
npm --version   # Should be v9.x or higher
git --version
```

---

## ⚡ Quick Start

Get up and running in 3 simple steps:

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/developer-tools-hub.git
cd developer-tools-hub
```

### 2️⃣ Install Dependencies

```bash
npm install
```

This will install dependencies for both frontend and backend.

### 3️⃣ Start Development Servers

```bash
npm run dev
```

That's it! 🎉 The application will open automatically:

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3300

---

## 📋 Detailed Setup

For a step-by-step setup guide with troubleshooting, see **[SETUP.md](./SETUP.md)**

### Environment Variables (Optional)

The application works out of the box with default values. For custom configuration:

**Backend** (`backend/.env`):
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```env
PORT=3300
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

**Frontend** (`frontend/.env`):
```bash
cp frontend/.env.example frontend/.env
```

Edit `frontend/.env`:
```env
VITE_API_URL=http://localhost:3300/api
```

---

## 📜 Available Scripts

### Root Level Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start both frontend and backend in development mode |
| `npm run dev:frontend` | Start only frontend |
| `npm run dev:backend` | Start only backend |
| `npm run build` | Build both projects for production |
| `npm run build:frontend` | Build only frontend |
| `npm run build:backend` | Build only backend |

### Frontend Commands

```bash
cd frontend

npm run dev              # Start Vite dev server (port 5173)
npm run build            # Build for production
npm run preview          # Preview production build
npm test                 # Run tests
npm run test:ui          # Run tests with UI
npm run test:coverage    # Run tests with coverage report
npm run type-check       # Check TypeScript types
```

### Backend Commands

```bash
cd backend

npm run dev              # Start with hot reload (port 3300)
npm run build            # Compile TypeScript to JavaScript
npm start                # Start production server
npm test                 # Run tests
npm run test:watch       # Run tests in watch mode
npm run test:coverage    # Run tests with coverage report
npm run type-check       # Check TypeScript types
```

---

## 🧪 Testing

The project has **71 passing tests** with comprehensive coverage!

### Run Tests

```bash
# Frontend tests (Vitest + React Testing Library)
cd frontend && npm test

# Backend tests (Jest)
cd backend && npm test

# All tests with coverage
cd frontend && npm run test:coverage
cd ../backend && npm run test:coverage
```

### Test Coverage

- **Frontend**: 35 tests covering components and utilities
- **Backend**: 36 tests covering controllers and utilities
- **Coverage**: > 80% statements, branches, functions, and lines

See **[TESTING.md](./TESTING.md)** for detailed testing documentation.

---

## 🚀 Deployment

### Quick Deploy

**Frontend (Vercel)** - Recommended ⭐
```bash
cd frontend
npm install -g vercel
vercel --prod
```

**Backend (Railway)** - Easy & Free ⭐
```bash
cd backend
npm install -g @railway/cli
railway login
railway up
```

### Alternative Platforms

- **Frontend**: Netlify, Cloudflare Pages, GitHub Pages
- **Backend**: Render, Heroku, AWS, DigitalOcean

📖 **Full deployment guide**: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [SETUP.md](./SETUP.md) | Step-by-step setup guide with troubleshooting |
| [DEPLOYMENT.md](./DEPLOYMENT.md) | Complete deployment instructions |
| [TESTING.md](./TESTING.md) | Testing guide and best practices |
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute to this project |
| [CHANGELOG.md](./CHANGELOG.md) | Version history and changes |

---

## 🤝 Contributing

We love contributions! Whether it's bug reports, feature requests, or code contributions.

### How to Contribute

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/YOUR_USERNAME/developer-tools-hub.git`
3. **Create** a branch: `git checkout -b feature/amazing-feature`
4. **Make** your changes
5. **Test** your changes: `npm test`
6. **Commit**: `git commit -m 'Add amazing feature'`
7. **Push**: `git push origin feature/amazing-feature`
8. **Open** a Pull Request

See **[CONTRIBUTING.md](./CONTRIBUTING.md)** for detailed guidelines.

---

## 🐛 Bug Reports & Feature Requests

Found a bug or have a feature idea?

- **Bug Reports**: [Open an issue](https://github.com/YOUR_USERNAME/developer-tools-hub/issues)
- **Feature Requests**: [Open an issue](https://github.com/YOUR_USERNAME/developer-tools-hub/issues)
- **Questions**: [Discussions](https://github.com/YOUR_USERNAME/developer-tools-hub/discussions)

---

## 📝 Roadmap

Future features we're planning:

- [ ] More tools (Regex tester, Color picker, UUID generator)
- [ ] Share tool results via URL
- [ ] Export/Import functionality
- [ ] Browser extension
- [ ] PWA support for offline use
- [ ] Multi-language support
- [ ] Tool history/favorites
- [ ] Code syntax highlighting themes

---

## ⭐ Show Your Support

If you find this project helpful, please consider:

- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 📢 Sharing with others
- 🤝 Contributing code

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI framework
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Vite](https://vitejs.dev/) - Build tool
- [sql-formatter](https://github.com/sql-formatter-org/sql-formatter) - SQL formatting
- All the amazing open-source contributors

---

## 📞 Contact

- **GitHub**: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- **Email**: your.email@example.com

---

<div align="center">

**Made with ❤️ by developers, for developers**

[⬆ Back to Top](#️-developer-tools-hub)

</div>
