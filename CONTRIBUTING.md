# Contributing to Developer Tools Hub

Thank you for your interest in contributing! This document provides guidelines for contributing to the project.

## Development Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd developer-tools-hub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Backend
   cp backend/.env.example backend/.env

   # Frontend
   cp frontend/.env.example frontend/.env
   ```

4. **Start development servers**
   ```bash
   npm run dev
   ```
   This starts both frontend (port 5173) and backend (port 3300).

## Project Structure

```
developer-tools-hub/
├── frontend/              # React frontend
│   ├── src/
│   │   ├── components/    # Reusable React components
│   │   ├── pages/         # Page components (tools)
│   │   ├── utils/         # Utility functions
│   │   ├── types/         # TypeScript type definitions
│   │   └── styles/        # CSS and Tailwind styles
│   └── package.json
├── backend/               # Express backend
│   ├── src/
│   │   ├── controllers/   # Request handlers
│   │   ├── routes/        # API routes
│   │   ├── utils/         # Utility functions
│   │   ├── types/         # TypeScript type definitions
│   │   └── middleware/    # Express middleware
│   └── package.json
└── package.json           # Root package.json (monorepo)
```

## Code Style

### TypeScript
- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` types when possible
- Use descriptive variable names

### React
- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use proper prop types

### CSS/Tailwind
- Use Tailwind utility classes
- Follow the existing design system
- Ensure dark mode compatibility
- Keep responsive design in mind

## Adding a New Tool

1. **Create backend endpoint**
   - Add controller in `backend/src/controllers/`
   - Add route in `backend/src/routes/index.ts`
   - Add utility functions in `backend/src/utils/`
   - Update types in `backend/src/types/index.ts`

2. **Create frontend component**
   - Add page component in `frontend/src/pages/`
   - Update `frontend/src/App.tsx` to include the new tool
   - Add tool to the home page in `frontend/src/pages/Home.tsx`
   - Update types in `frontend/src/types/index.ts`

3. **Test thoroughly**
   - Test all functionality
   - Test error cases
   - Test keyboard shortcuts
   - Test dark mode
   - Test responsive design

## Testing

Currently, the project doesn't have automated tests. Contributions to add testing would be welcome!

### Manual Testing Checklist
- [ ] All tool functions work correctly
- [ ] Error messages display properly
- [ ] Copy to clipboard works
- [ ] Keyboard shortcuts work (Ctrl+Enter)
- [ ] Dark mode toggle works
- [ ] Responsive design works on mobile
- [ ] No console errors
- [ ] API endpoints return correct responses

## Pull Request Process

1. **Fork the repository**

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow the code style guidelines
   - Add comments for complex logic
   - Keep commits focused and atomic

4. **Test your changes**
   - Run the dev server and test manually
   - Ensure no TypeScript errors: `npm run type-check`
   - Check for console errors

5. **Commit your changes**
   ```bash
   git add .
   git commit -m "Add feature: description of feature"
   ```

   Commit message format:
   - `feat:` New feature
   - `fix:` Bug fix
   - `docs:` Documentation changes
   - `style:` Code style changes (formatting, etc.)
   - `refactor:` Code refactoring
   - `test:` Adding tests
   - `chore:` Maintenance tasks

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Select your fork and branch
   - Fill in the PR template
   - Wait for review

## Feature Requests

Have an idea for a new tool or feature?

1. Check existing issues to avoid duplicates
2. Open a new issue with the "feature request" label
3. Describe the feature and its benefits
4. Discuss implementation approach if applicable

## Bug Reports

Found a bug?

1. Check if it's already reported
2. Open a new issue with the "bug" label
3. Include:
   - Description of the bug
   - Steps to reproduce
   - Expected behavior
   - Actual behavior
   - Browser/environment info
   - Screenshots if applicable

## Code Review Guidelines

When reviewing PRs:
- Be respectful and constructive
- Focus on code quality and maintainability
- Test the changes locally
- Check for edge cases
- Ensure documentation is updated

## Questions?

If you have questions:
- Check the README.md
- Check the DEPLOYMENT.md for deployment questions
- Open an issue with the "question" label
- Reach out to maintainers

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).
