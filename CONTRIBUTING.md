# Contributing to Fynd Commerce App

Thank you for your interest in contributing to the Fynd Commerce App! This document provides guidelines and information for contributors.

## 🤝 How to Contribute

### Reporting Issues

Before creating an issue, please:

1. **Search existing issues** to avoid duplicates
2. **Check the documentation** for solutions
3. **Provide detailed information** including:
   - Platform (iOS/Android)
   - React Native version
   - Steps to reproduce
   - Expected vs actual behavior
   - Screenshots/videos if applicable

### Feature Requests

When requesting features:

1. **Describe the problem** you're trying to solve
2. **Explain why** this feature is needed
3. **Provide use cases** and examples
4. **Consider implementation** complexity

### Code Contributions

#### Prerequisites

- Node.js >= 18.0.0
- React Native CLI
- Xcode (for iOS development)
- Android Studio (for Android development)
- Git

#### Development Setup

1. **Fork the repository**
2. **Clone your fork**:

   ```bash
   git clone https://github.com/your-username/fynd-commerce-app.git
   cd fynd-commerce-app
   ```

3. **Install dependencies**:

   ```bash
   npm install
   ```

4. **Setup environment**:

   ```bash
   cp .sampleenv .env
   # Edit .env with your configuration
   ```

5. **iOS setup** (macOS only):
   ```bash
   cd ios && pod install && cd ..
   ```

#### Development Workflow

1. **Create a feature branch**:

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes** following the coding standards

3. **Write/update tests** for your changes

4. **Run tests**:

   ```bash
   npm test
   ```

5. **Check code quality**:

   ```bash
   npm run lint
   ```

6. **Commit your changes** using conventional commits:

   ```bash
   git commit -m "feat: add new authentication feature"
   ```

7. **Push to your fork**:

   ```bash
   git push origin feature/your-feature-name
   ```

8. **Create a Pull Request**

## 📋 Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define proper interfaces and types
- Use strict type checking
- Avoid `any` type unless absolutely necessary

### React Native

- Follow React Native best practices
- Use functional components with hooks
- Implement proper error boundaries
- Optimize for performance

### Component Structure

```
component-name/
├── component-name.tsx
├── component-name.style.ts
├── component-name.type.ts
├── hooks/
│   └── use-component-name.tsx
└── README.md
```

### Styling

- Use styled-components for styling
- Follow the theme system
- Use the scale utility for responsive design
- Maintain consistency with existing components

### Testing

- Write unit tests for all components
- Use React Native Testing Library
- Maintain good test coverage
- Test both success and error scenarios

## 🧪 Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run specific test file
npm test -- --testPathPattern="component-name.test.tsx"

# Run tests in watch mode
npm test -- --watch
```

### Test Guidelines

- Test component rendering
- Test user interactions
- Test error scenarios
- Test accessibility features
- Mock external dependencies

## 📝 Documentation

### Code Documentation

- Add JSDoc comments for public APIs
- Document complex logic
- Update README files for components
- Keep documentation up to date

### Commit Messages

Use conventional commits:

- `feat:` New features
- `fix:` Bug fixes
- `docs:` Documentation changes
- `style:` Code style changes
- `refactor:` Code refactoring
- `test:` Test changes
- `chore:` Build/tooling changes

### Pull Request Guidelines

1. **Clear title** describing the change
2. **Detailed description** of what was changed and why
3. **Link to related issues**
4. **Screenshots** for UI changes
5. **Test coverage** information
6. **Breaking changes** clearly marked

## 🔍 Code Review Process

1. **Automated checks** must pass
2. **Code review** by maintainers
3. **Address feedback** and make changes
4. **Maintainer approval** required
5. **Merge to main branch**

## 🚀 Release Process

### Versioning

We follow [Semantic Versioning](https://semver.org/):

- **Major** (x.0.0): Breaking changes
- **Minor** (0.x.0): New features, backward compatible
- **Patch** (0.0.x): Bug fixes, backward compatible

### Release Checklist

- [ ] All tests pass
- [ ] Documentation updated
- [ ] Changelog updated
- [ ] Version bumped
- [ ] Release notes prepared
- [ ] Tagged release

## 🆘 Getting Help

- **GitHub Issues**: For bugs and feature requests
- **GitHub Discussions**: For questions and discussions
- **Documentation**: Check the docs folder
- **Code Examples**: Look at existing implementations

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the MIT License.

## 🙏 Recognition

Contributors will be recognized in:

- GitHub contributors list
- Release notes
- Project documentation
- Community acknowledgments

Thank you for contributing to the Fynd Commerce App! 🚀
