# Contributing to Parallel Logger

Thank you for your interest in contributing to Parallel Logger! This document provides guidelines and information for contributors.

## Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/xeoxaz/parallel-logger.git
   cd parallel-logger
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   bun install
   ```

3. **Run the demo**
   ```bash
   npm run demo
   # or
   bun run index.ts
   ```

## Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Follow the existing code style
   - Add tests if applicable
   - Update documentation as needed

3. **Test your changes**
   ```bash
   # Run TypeScript compilation check
   npx tsc --noEmit

   # Run the demo to ensure it works
   npm run demo
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add your feature description"
   ```

5. **Push and create a pull request**
   ```bash
   git push origin feature/your-feature-name
   ```

## Code Style Guidelines

- **TypeScript**: Use TypeScript for all new code
- **Naming**: Use descriptive, camelCase names for variables and functions
- **Comments**: Add JSDoc comments for public APIs
- **Error Handling**: Handle errors gracefully and provide meaningful error messages
- **Performance**: Consider performance implications of changes

## Commit Message Format

We follow conventional commit format:

- `feat:` - New features
- `fix:` - Bug fixes
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Example: `feat: add support for custom timestamp formats`

## Testing

Currently, this project doesn't have automated tests. When contributing:

1. Test your changes manually
2. Ensure the demo works correctly
3. Test on different Node.js versions if possible
4. Test on different terminal environments

## Documentation

- Update the README.md if you add new features
- Add JSDoc comments to new functions/classes
- Update examples if the API changes

## Issues and Discussions

- **Bug Reports**: Use the bug report template
- **Feature Requests**: Use the feature request template
- **Questions**: Start a discussion or ask in issues

## License

By contributing to this project, you agree that your contributions will be licensed under the MIT License.
