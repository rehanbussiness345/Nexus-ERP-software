# Contributing to NexusERP

First off, thank you for considering contributing to NexusERP! It's people like you that make NexusERP such a great tool.

## Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Pull Request Process](#pull-request-process)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Testing](#testing)
- [Documentation](#documentation)

## Code of Conduct

This project and everyone participating in it is governed by our [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/nexuserp.git
   cd nexuserp
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/original/nexuserp.git
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Set up environment**:
   ```bash
   cp .env.example .env
   # Edit .env with your local configuration
   ```
6. **Start development server**:
   ```bash
   npm run dev
   ```

## Development Workflow

1. **Create a branch** for your feature or fix:
   ```bash
   git checkout -b feature/your-feature-name
   # or
   git checkout -b fix/your-bug-fix
   ```

2. **Make your changes** following our coding standards

3. **Test your changes**:
   ```bash
   npm run typecheck
   npm run lint
   npm test
   ```

4. **Commit your changes** following our commit guidelines

5. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Open a Pull Request**

## Pull Request Process

1. Update the README.md with details of changes if needed
2. Update the CHANGELOG.md with your changes
3. Ensure all tests pass and the build succeeds
4. Request review from maintainers
5. Address any feedback from code review
6. Once approved, a maintainer will merge your PR

### PR Title Format

Use conventional commits format:
- `feat: add new feature`
- `fix: resolve bug`
- `docs: update documentation`
- `style: formatting changes`
- `refactor: code refactoring`
- `test: add tests`
- `chore: maintenance tasks`

## Coding Standards

### TypeScript

- Use TypeScript for all new code
- Define proper types and interfaces
- Avoid `any` type; use `unknown` if necessary
- Use strict mode

### React/Next.js

- Use functional components with hooks
- Prefer Server Components where possible
- Keep components small and focused
- Use meaningful component names

### Styling

- Use Tailwind CSS utility classes
- Follow mobile-first approach
- Maintain consistent spacing (use design tokens)

### File Structure

```
src/
├── app/           # Next.js routes
├── components/    # Reusable components
├── db/            # Database schema and client
├── lib/           # Utility functions
└── types/         # TypeScript type definitions
```

### Naming Conventions

| Type | Convention | Example |
|------|------------|---------|
| Components | PascalCase | `DataTable.tsx` |
| Functions | camelCase | `formatCurrency()` |
| Constants | UPPER_SNAKE_CASE | `MAX_RETRIES` |
| Types | PascalCase | `UserRole` |
| Files | kebab-case or camelCase | `api-response.ts` |

## Commit Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting, semicolons, etc.)
- `refactor`: Code refactoring
- `perf`: Performance improvement
- `test`: Adding tests
- `chore`: Maintenance tasks

### Examples

```
feat(auth): add two-factor authentication

fix(invoices): correct tax calculation

docs: update API documentation

refactor(dashboard): simplify chart components
```

## Testing

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Writing Tests

- Write tests for new features
- Maintain existing test coverage
- Use descriptive test names
- Test edge cases

## Documentation

- Document new features in README.md
- Add JSDoc comments for public APIs
- Update API documentation for new endpoints
- Include examples where helpful

## Questions?

Feel free to open an issue for any questions or concerns.

Thank you for contributing! 🎉
