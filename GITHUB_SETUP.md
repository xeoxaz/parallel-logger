# GitHub Repository Setup Guide

This guide will help you create and configure the GitHub repository for Parallel Logger.

## Step 1: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in the repository details:
   - **Repository name**: `parallel-logger`
   - **Description**: `A creative two-column side-by-side logging system for Node.js`
   - **Visibility**: Public (recommended for npm packages)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click "Create repository"

## Step 2: Push to GitHub

After creating the repository, GitHub will show you the commands to push your existing code:

```bash
git remote add origin https://github.com/YOUR_USERNAME/parallel-logger.git
git branch -M main
git push -u origin main
```

## Step 3: Configure Repository Settings

### General Settings
1. Go to your repository Settings
2. Under "General":
   - ✅ **Issues**: Enable
   - ✅ **Discussions**: Enable (optional)
   - ✅ **Projects**: Enable (optional)

### Branches Protection (Recommended)
1. Go to Settings → Branches
2. Click "Add rule"
3. Branch name pattern: `main`
4. Enable:
   - ✅ Require pull request reviews before merging
   - ✅ Require status checks to pass before merging
   - ✅ Include administrators

## Step 4: Set Up NPM Publishing

### Option 1: Manual Publishing
```bash
npm login
npm publish
```

### Option 2: Automated Publishing (Recommended)
1. Go to your repository Settings → Secrets and variables → Actions
2. Add a new repository secret named `NPM_TOKEN`
3. Get your NPM token from [npmjs.com](https://www.npmjs.com/settings/tokens)
4. The GitHub Actions workflow will automatically publish on pushes to main

## Step 5: Add Repository Topics

Go to Settings → General and add these topics:
- `logging`
- `typescript`
- `nodejs`
- `terminal`
- `cli`
- `parallel`
- `side-by-side`

## Step 6: Create Initial Release

1. Go to Releases in your repository
2. Click "Create a new release"
3. Tag version: `v1.0.0`
4. Release title: `Parallel Logger v1.0.0`
5. Copy the description from your README.md
6. Publish release

## Step 7: Update Repository URLs

Make sure your `package.json` has the correct URLs:
```json
{
  "repository": {
    "type": "git",
    "url": "https://github.com/YOUR_USERNAME/parallel-logger.git"
  },
  "bugs": {
    "url": "https://github.com/YOUR_USERNAME/parallel-logger/issues"
  },
  "homepage": "https://github.com/YOUR_USERNAME/parallel-logger#readme"
}
```

## Optional Enhancements

### Add Repository Badges
Consider adding these badges to your README:
- Build Status
- NPM Version
- License
- Downloads

### Set Up CodeQL
Go to Settings → Security → Code scanning → Set up code scanning

### Enable Dependabot
Go to Settings → Security → Dependabot → Enable Dependabot

## Verification Checklist

- [ ] Repository created on GitHub
- [ ] Code pushed successfully
- [ ] GitHub Actions workflow runs
- [ ] Issues and pull requests enabled
- [ ] Repository topics added
- [ ] Initial release created
- [ ] NPM package published
- [ ] Repository URLs updated in package.json

## Need Help?

If you encounter any issues:
1. Check the GitHub Actions logs for errors
2. Verify your NPM token is correct
3. Make sure all files are committed and pushed
4. Check that your repository name matches exactly: `parallel-logger`
