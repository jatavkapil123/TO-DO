# Contributing to Full-Stack Todo Application

Thank you for your interest in contributing to this project! This document provides guidelines and information for contributors.

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- Node.js 14+
- Git

### Setup Development Environment

1. **Fork and Clone**
   ```bash
   git clone https://github.com/YOUR_USERNAME/fullstack-todo-app.git
   cd fullstack-todo-app
   ```

2. **Backend Setup**
   ```bash
   cd backend
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

4. **Run the Application**
   ```bash
   # Terminal 1 - Backend
   cd backend && python main.py
   
   # Terminal 2 - Frontend
   cd frontend && npm start
   ```

## 🛠️ Development Guidelines

### Code Style

#### Python (Backend)
- Follow PEP 8 style guide
- Use type hints where possible
- Write docstrings for functions and classes
- Use meaningful variable and function names

#### JavaScript/React (Frontend)
- Use ES6+ features
- Follow React best practices
- Use functional components with hooks
- Maintain consistent indentation (2 spaces)

### Commit Messages
Follow conventional commit format:
```
type(scope): description

Examples:
feat(auth): add password reset functionality
fix(tasks): resolve task deletion bug
docs(readme): update installation instructions
style(frontend): improve responsive design
```

### Branch Naming
- `feature/feature-name` - New features
- `fix/bug-description` - Bug fixes
- `docs/documentation-update` - Documentation changes
- `refactor/component-name` - Code refactoring

## 🧪 Testing

### Backend Testing
```bash
cd backend
pytest
```

### Frontend Testing
```bash
cd frontend
npm test
```

### Manual Testing
1. Test all CRUD operations
2. Verify authentication flow
3. Check responsive design
4. Test error handling

## 📝 Pull Request Process

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make Changes**
   - Write clean, documented code
   - Add tests for new functionality
   - Update documentation if needed

3. **Test Your Changes**
   - Run all tests
   - Test manually in browser
   - Check for console errors

4. **Commit Changes**
   ```bash
   git add .
   git commit -m "feat(scope): your descriptive message"
   ```

5. **Push and Create PR**
   ```bash
   git push origin feature/your-feature-name
   ```
   Then create a Pull Request on GitHub.

### PR Requirements
- [ ] Code follows style guidelines
- [ ] Tests pass
- [ ] Documentation updated
- [ ] No console errors
- [ ] Responsive design maintained

## 🐛 Bug Reports

When reporting bugs, please include:

1. **Environment Information**
   - OS and version
   - Browser and version
   - Node.js and Python versions

2. **Steps to Reproduce**
   - Clear, numbered steps
   - Expected vs actual behavior
   - Screenshots if applicable

3. **Additional Context**
   - Console errors
   - Network requests (if relevant)
   - Any error messages

## 💡 Feature Requests

For feature requests, please provide:

1. **Problem Description**
   - What problem does this solve?
   - Who would benefit from this feature?

2. **Proposed Solution**
   - Detailed description of the feature
   - How should it work?

3. **Alternatives Considered**
   - Other solutions you've considered
   - Why is this the best approach?

## 🏗️ Architecture Guidelines

### Backend Structure
```
backend/
├── main.py          # FastAPI application
├── database.py      # Database models
├── auth.py          # Authentication logic
├── schemas.py       # Pydantic schemas
└── tests/           # Test files
```

### Frontend Structure
```
frontend/src/
├── components/      # React components
├── context/         # Context providers
├── hooks/           # Custom hooks (future)
├── utils/           # Utility functions (future)
└── tests/           # Test files (future)
```

## 📚 Resources

- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [React Documentation](https://reactjs.org/docs/)
- [SQLAlchemy Documentation](https://docs.sqlalchemy.org/)
- [Project Analysis](./PROJECT_ANALYSIS.md)
- [Interview Questions](./INTERVIEW_QUESTIONS.md)

## 🤝 Code of Conduct

### Our Pledge
We pledge to make participation in our project a harassment-free experience for everyone, regardless of age, body size, disability, ethnicity, gender identity and expression, level of experience, nationality, personal appearance, race, religion, or sexual identity and orientation.

### Our Standards
- Using welcoming and inclusive language
- Being respectful of differing viewpoints
- Gracefully accepting constructive criticism
- Focusing on what is best for the community
- Showing empathy towards other community members

## 📞 Getting Help

- Create an issue for bugs or feature requests
- Start a discussion for questions
- Check existing issues before creating new ones

## 🎉 Recognition

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- Special thanks for first-time contributors

Thank you for contributing to making this project better! 🚀