# Contributing to جریان ذهن (FlowSense)

Thank you for your interest in contributing to جریان ذهن (FlowSense) Frontend! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### 1. Fork and Clone
1. Fork the repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone https://github.com/yourusername/flowsense-frontend.git
   cd flowsense-frontend
   ```

### 2. Setup Development Environment
1. Install dependencies:
   ```bash
   npm install
   ```

2. Start development server:
   ```bash
   npm run dev
   ```

3. Open `http://localhost:5173` in your browser

### 3. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-fix-name
```

### 4. Make Your Changes
- Follow the coding standards below
- Write meaningful commit messages
- Test your changes thoroughly
- Update documentation if needed

### 5. Commit and Push
```bash
git add .
git commit -m "feat: add new feature description"
git push origin feature/your-feature-name
```

### 6. Create a Pull Request
1. Go to your fork on GitHub
2. Click "New Pull Request"
3. Select the main branch as the base
4. Fill out the PR template
5. Submit the PR

## 📋 Pull Request Guidelines

### PR Title Format
Use conventional commit format:
- `feat:` for new features
- `fix:` for bug fixes
- `docs:` for documentation changes
- `style:` for formatting changes
- `refactor:` for code refactoring
- `test:` for adding tests
- `chore:` for maintenance tasks

### PR Description Template
```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
- [ ] Unit tests pass
- [ ] Integration tests pass
- [ ] Manual testing completed

## Screenshots (if applicable)
Add screenshots for UI changes

## Checklist
- [ ] Code follows style guidelines
- [ ] Self-review completed
- [ ] Documentation updated
- [ ] No console errors
- [ ] Responsive design tested
```

## 🎨 Coding Standards

### JavaScript/React
- Use functional components with hooks
- Follow React best practices
- Use meaningful variable and function names
- Add JSDoc comments for complex functions
- Keep components small and focused

### Styling
- Use Tailwind CSS classes
- Follow mobile-first responsive design
- Maintain consistent spacing and colors
- Use CSS variables for theming

### Internationalization
- All user-facing text must use i18n
- Add translations for both English and Persian
- Test RTL layout for Persian language
- Use proper number formatting

### File Structure
```
src/
├── components/
│   ├── ui/           # Reusable UI components
│   └── feature/      # Feature-specific components
├── hooks/            # Custom React hooks
├── lib/              # Utility functions
├── i18n/             # Internationalization
└── assets/           # Static assets
```

## 🧪 Testing Guidelines

### Unit Tests
- Write tests for utility functions
- Test component rendering and interactions
- Mock external dependencies
- Aim for >80% code coverage

### Integration Tests
- Test component interactions
- Test routing and navigation
- Test form submissions
- Test API integrations

### Manual Testing
- Test on different browsers
- Test responsive design
- Test accessibility features
- Test language switching

## 🌐 Internationalization Guidelines

### Adding New Text
1. Add English text to `src/i18n/locales/en.json`
2. Add Persian translation to `src/i18n/locales/fa.json`
3. Use translation keys in components:
   ```jsx
   const { t } = useTranslation()
   return <h1>{t('app.title')}</h1>
   ```

### RTL Support
- Test Persian layout thoroughly
- Ensure proper text alignment
- Check icon and button positioning
- Verify form input directions

## 🐛 Bug Reports

### Before Submitting
1. Check existing issues
2. Try to reproduce the bug
3. Check browser console for errors
4. Test on different browsers

### Bug Report Template
```markdown
## Bug Description
Clear description of the issue

## Steps to Reproduce
1. Go to '...'
2. Click on '...'
3. Scroll down to '...'
4. See error

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: [e.g. macOS, Windows, Linux]
- Browser: [e.g. Chrome, Firefox, Safari]
- Version: [e.g. 22]

## Screenshots
Add screenshots if applicable

## Console Errors
Copy any console errors
```

## 💡 Feature Requests

### Before Submitting
1. Check existing feature requests
2. Consider if it aligns with project goals
3. Think about implementation complexity
4. Consider internationalization needs

### Feature Request Template
```markdown
## Feature Description
Clear description of the feature

## Problem Statement
What problem does this solve?

## Proposed Solution
How should this be implemented?

## Alternative Solutions
Other ways to solve this problem

## Mockups/Screenshots
Visual examples if applicable

## Additional Context
Any other relevant information
```

## 📚 Documentation

### Code Documentation
- Add JSDoc comments for functions
- Document complex algorithms
- Explain business logic
- Add inline comments for tricky code

### User Documentation
- Update README.md for new features
- Add usage examples
- Document configuration options
- Include troubleshooting guides

## 🔒 Security

### Security Guidelines
- Never commit sensitive data
- Use environment variables for secrets
- Validate user inputs
- Sanitize data before rendering
- Follow OWASP guidelines

### Reporting Security Issues
- Email security issues to maintainers
- Don't create public issues for security bugs
- Provide detailed reproduction steps
- Allow time for fixes before disclosure

## 🎯 Project Goals

### Current Focus Areas
- Performance optimization
- Accessibility improvements
- Mobile responsiveness
- Internationalization
- Code quality

### Future Roadmap
- TypeScript migration
- Advanced testing
- Performance monitoring
- Advanced analytics
- Plugin system

## 📞 Getting Help

### Communication Channels
- GitHub Issues for bugs and features
- GitHub Discussions for questions
- Email for security issues
- Discord/Slack for community chat

### Resources
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [React i18next Documentation](https://react.i18next.com/)

## 🙏 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes
- Project documentation
- Community announcements

Thank you for contributing to جریان ذهن (FlowSense)! 🚀 