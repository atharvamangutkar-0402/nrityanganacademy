# Install Git and Deploy - Windows Guide

## You Need to Install Git First!

Git is not installed on your computer. Here's how to fix it:

### Step 1: Download and Install Git

1. Go to: https://git-scm.com/download/win
2. Download "64-bit Git for Windows Setup"
3. Run the installer
4. **Important:** During installation:
   - Keep all default settings
   - When asked about "Adjusting your PATH environment", choose "Git from the command line and also from 3rd-party software"
   - Click "Next" through all other options
5. Click "Install"
6. Click "Finish"

### Step 2: Restart Your Terminal

1. Close your current PowerShell/Command Prompt window
2. Open a NEW PowerShell or Command Prompt
3. Navigate back to your project:
   ```cmd
   cd D:\New-Proj
   ```

### Step 3: Verify Git is Installed

```cmd
git --version
```

You should see something like: `git version 2.x.x`

### Step 4: Configure Git (First Time Only)

```cmd
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Replace with your actual name and email.

### Step 5: Push to GitHub

Now run these commands ONE AT A TIME (not all together):

```cmd
git init
```

```cmd
git add .
```

```cmd
git commit -m "Initial commit - Nrityangan Academy"
```

```cmd
git branch -M main
```

```cmd
git remote add origin https://github.com/atharvamangutkar-0402/Nrityangan-Academy.git
```

```cmd
git push -u origin main
```

---

## Option 2: Use GitHub Desktop (Easier!)

If you don't want to use command line:

### Step 1: Download GitHub Desktop

1. Go to: https://desktop.github.com/
2. Download and install GitHub Desktop
3. Sign in with your GitHub account

### Step 2: Add Your Project

1. Open GitHub Desktop
2. Click "File" → "Add Local Repository"
3. Click "Choose..." and select your project folder: `D:\New-Proj`
4. If it says "not a git repository", click "Create a repository"
5. Uncheck "Initialize with README" (you already have one)
6. Click "Create Repository"

### Step 3: Publish to GitHub

1. Click "Publish repository" button at the top
2. Repository name: `Nrityangan-Academy`
3. Uncheck "Keep this code private" if you want it public
4. Click "Publish repository"

Done! Your code is now on GitHub! 🎉

---

## After Git is Set Up

Once your code is on GitHub, continue with Vercel deployment:

### Go to Vercel

1. Visit: https://vercel.com
2. Sign in with GitHub
3. Click "Add New Project"
4. Import your `Nrityangan-Academy` repository
5. Add environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
6. Click "Deploy"

---

## Quick Links

- **Git Download:** https://git-scm.com/download/win
- **GitHub Desktop:** https://desktop.github.com/
- **Your GitHub Repo:** https://github.com/atharvamangutkar-0402/Nrityangan-Academy
- **Vercel:** https://vercel.com

---

## Need Help?

### Git Not Found After Installation?
- Restart your computer
- Open a NEW terminal window
- Try again

### GitHub Desktop Not Working?
- Make sure you're signed in
- Check your internet connection
- Try refreshing

### Still Stuck?
- Use GitHub Desktop (it's easier!)
- Or ask for help with the specific error message

---

## I Recommend: GitHub Desktop

For Windows users, GitHub Desktop is much easier than command line. It's what I'd use! 😊

Download it here: https://desktop.github.com/
