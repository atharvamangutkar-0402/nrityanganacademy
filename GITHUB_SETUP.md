# GitHub Setup Guide

## Quick Start - Push to GitHub

### Option 1: Create New Repository on GitHub First

1. Go to [GitHub](https://github.com) and sign in

2. Click the "+" icon → "New repository"

3. Fill in:
   - Repository name: `nrityangan-academy` (or your choice)
   - Description: "Bharatanatyam Dance School Website"
   - Choose: Private or Public
   - **DO NOT** initialize with README, .gitignore, or license

4. Click "Create repository"

5. In your project folder, run these commands:

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Nrityangan Academy website"

# Add GitHub as remote (replace with your URL)
git remote add origin https://github.com/YOUR_USERNAME/nrityangan-academy.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Option 2: Using GitHub Desktop (Easier)

1. Download [GitHub Desktop](https://desktop.github.com/)

2. Open GitHub Desktop

3. File → Add Local Repository → Choose your project folder

4. Click "Publish repository"

5. Choose name and visibility (private/public)

6. Click "Publish repository"

Done! ✅

## What Gets Pushed to GitHub

✅ **Included:**
- All source code (`src/` folder)
- Configuration files
- Package files
- Documentation
- Supabase SQL files

❌ **Excluded (in .gitignore):**
- `node_modules/` (dependencies)
- `.next/` (build files)
- `.env.local` (secrets - NEVER commit this!)
- `.env` (secrets)

## Important: Protect Your Secrets

Your `.env.local` file contains sensitive information and is automatically excluded from Git.

**Never commit:**
- Supabase keys
- API keys
- Passwords
- Service role keys

These will be added separately in Vercel during deployment.

## After Pushing to GitHub

Your repository is now ready for Vercel deployment!

Next steps:
1. Go to [Vercel](https://vercel.com)
2. Import your GitHub repository
3. Follow the `DEPLOYMENT_GUIDE.md`

## Updating Your Code

After making changes:

```bash
# Check what changed
git status

# Add changes
git add .

# Commit with a message
git commit -m "Description of what you changed"

# Push to GitHub
git push
```

Vercel will automatically redeploy when you push to GitHub!

## Common Git Commands

```bash
# See current status
git status

# See commit history
git log --oneline

# Create a new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Pull latest changes
git pull

# Undo uncommitted changes
git checkout -- .
```

## Troubleshooting

### "Repository already exists"
If you get this error, the folder already has git initialized. Just add the remote:
```bash
git remote add origin https://github.com/YOUR_USERNAME/your-repo.git
git push -u origin main
```

### "Permission denied"
You need to authenticate with GitHub:
- Use GitHub Desktop (easier), or
- Set up SSH keys, or
- Use Personal Access Token

### "Large files"
If you get errors about large files:
```bash
# Remove node_modules if accidentally added
git rm -r --cached node_modules
git commit -m "Remove node_modules"
```

## Repository Settings (Optional)

After pushing, you can configure:

1. **Branch Protection:**
   - Settings → Branches → Add rule
   - Protect `main` branch

2. **Collaborators:**
   - Settings → Collaborators
   - Add team members

3. **Secrets:**
   - Settings → Secrets and variables → Actions
   - Add secrets for CI/CD (if needed)

## Ready for Deployment! 🚀

Once your code is on GitHub, proceed to `DEPLOYMENT_GUIDE.md` to deploy to Vercel.
