# Contributing to MechAgrinics

Thank you for your interest in contributing to MechAgrinics! This document provides guidelines for contributing to the project.

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/your-username/mechagrinics-app.git
   cd mechagrinics-app
   ```
3. **Run the setup script**:
   ```bash
   # Linux/Mac
   chmod +x setup.sh
   ./setup.sh
   
   # Windows
   setup.bat
   ```
4. **Create a branch** for your feature:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 📝 Development Guidelines

### Code Style

- Use **TypeScript** for all new files
- Follow existing code formatting
- Use **functional components** with hooks
- Keep components **small and focused**
- Write **descriptive variable names**

### Component Structure

```typescript
import React from 'react';
import { Button } from '@/app/components/ui/button';

interface MyComponentProps {
  title: string;
  onAction: () => void;
}

export const MyComponent: React.FC<MyComponentProps> = ({ title, onAction }) => {
  // Component logic
  
  return (
    <div>
      {/* JSX */}
    </div>
  );
};
```

### File Naming

- Components: `PascalCase.tsx` (e.g., `Dashboard.tsx`)
- Utilities: `camelCase.ts` (e.g., `esp32Service.ts`)
- Styles: `kebab-case.css` (e.g., `theme.css`)

### Commit Messages

Follow conventional commits:

```
type(scope): description

[optional body]

[optional footer]
```

Types:
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding tests
- `chore`: Maintenance tasks

Examples:
```
feat(dashboard): add battery percentage indicator
fix(esp32): resolve connection timeout issue
docs(readme): update installation instructions
```

## 🧪 Testing

Before submitting:

1. **Build the project**:
   ```bash
   pnpm build
   ```

2. **Test locally**:
   ```bash
   pnpm dev
   ```

3. **Check all features work**:
   - Login/logout
   - Dashboard controls
   - Job history
   - Settings
   - Dark mode
   - Mobile responsiveness

## 📤 Submitting Changes

1. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: add new feature"
   ```

2. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

3. **Create a Pull Request**:
   - Go to the original repository
   - Click "New Pull Request"
   - Select your branch
   - Fill in the PR template
   - Submit!

## 🐛 Reporting Bugs

When reporting bugs, include:

- **Description** of the issue
- **Steps to reproduce**
- **Expected behavior**
- **Actual behavior**
- **Screenshots** (if applicable)
- **Environment**:
  - OS
  - Browser
  - Node.js version
  - App version

## 💡 Feature Requests

For new features:

1. **Check existing issues** to avoid duplicates
2. **Open a new issue** with:
   - Clear description
   - Use case
   - Mockups/examples (if applicable)
3. **Wait for discussion** before starting work

## 🏗️ Project Areas

### High Priority
- ESP32 integration improvements
- Real-time data visualization
- PWA support
- Multi-language translations

### Medium Priority
- Additional sensors support
- Advanced analytics
- Export/import job data
- User roles and permissions

### Future Ideas
- Mobile app (React Native)
- Desktop app (Electron)
- Voice control
- AI-powered recommendations

## 📚 Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Vite Guide](https://vitejs.dev/guide/)

## 🤝 Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism
- Focus on what's best for the project

## ❓ Questions?

Feel free to:
- Open an issue with the `question` label
- Start a discussion on GitHub
- Contact the maintainers

---

Thank you for contributing to MechAgrinics! 🌱
