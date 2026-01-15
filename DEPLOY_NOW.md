# Deploy Now - Copy & Paste Commands 🚀

## Step 1: Push to GitHub (2 minutes)

### ⚠️ IMPORTANT: Do you have Git installed?

If you get "git is not recognized" error, you need to install Git first!

**👉 Open `INSTALL_GIT_AND_DEPLOY.md` for installation instructions**

Or use **GitHub Desktop** (easier): https://desktop.github.com/

---

### Option A: Using Git Command Line

#### First, create a repository on GitHub:
1. Go to https://github.com/new
2. Name it: `nrityangan-academy`
3. Keep it Private or Public (your choice)
4. **DO NOT** check any boxes (no README, no .gitignore)
5. Click "Create repository"

#### Then run these commands ONE AT A TIME:

```bash
git init
```
```bash
git add .
```
```bash
git commit -m "Initial commit - Nrityangan Academy"
```
```bash
git branch -M main
```
```bash
git remote add origin https://github.com/atharvamangutkar-0402/Nrityangan-Academy.git
```
```bash
git push -u origin main
```

---

### Option B: Using GitHub Desktop (Easier!)

1. Download: https://desktop.github.com/
2. Install and sign in with GitHub
3. File → Add Local Repository → Choose `D:\New-Proj`
4. Click "Publish repository"
5. Done! ✅

**I recommend GitHub Desktop for Windows users!**

---

## Step 2: Set Up Supabase Database (5 minutes)

1. Go to https://supabase.com/dashboard
2. Click "New Project"
3. Fill in:
   - Name: `nrityangan-academy`
   - Database Password: (create a strong password)
   - Region: Choose closest to you
4. Click "Create new project" (wait 2 minutes)

### Run SQL Files:

Once project is ready:
1. Click "SQL Editor" in left sidebar
2. Click "New query"
3. Copy and paste content from each file below, one at a time:

**File 1: schema.sql**
- Copy all content from `supabase/schema.sql`
- Paste in SQL Editor
- Click "Run"

**File 2: rls-policies.sql**
- Copy all content from `supabase/rls-policies.sql`
- Paste in SQL Editor
- Click "Run"

**File 3: add-site-settings.sql**
- Copy all content from `supabase/add-site-settings.sql`
- Paste in SQL Editor
- Click "Run"

**File 4: add-join-link.sql**
- Copy all content from `supabase/add-join-link.sql`
- Paste in SQL Editor
- Click "Run"

**File 5: fix-policies.sql**
- Copy all content from `supabase/fix-policies.sql`
- Paste in SQL Editor
- Click "Run"

### Create Admin User:

1. Click "Authentication" in left sidebar
2. Click "Users" tab
3. Click "Add user" → "Create new user"
4. Enter:
   - Email: your-email@example.com
   - Password: (create a strong password)
   - ✅ Check "Auto Confirm User"
5. Click "Create user"

**SAVE THESE CREDENTIALS!** You'll need them to log in.

### Get Your API Keys:

1. Click "Settings" (gear icon) in left sidebar
2. Click "API"
3. Copy these three values:
   - **Project URL** (starts with https://)
   - **anon public** key (long string)
   - **service_role** key (long string - click "Reveal" first)

**Keep these safe!** You'll need them in the next step.

---

## Step 3: Deploy to Vercel (3 minutes)

1. Go to https://vercel.com/signup
2. Click "Continue with GitHub"
3. Authorize Vercel

### Import Your Project:

1. Click "Add New..." → "Project"
2. Find your `nrityangan-academy` repository
3. Click "Import"

### Add Environment Variables:

1. Click "Environment Variables" section
2. Add these three variables:

**Variable 1:**
- Key: `NEXT_PUBLIC_SUPABASE_URL`
- Value: (paste your Project URL from Supabase)

**Variable 2:**
- Key: `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Value: (paste your anon public key from Supabase)

**Variable 3:**
- Key: `SUPABASE_SERVICE_ROLE_KEY`
- Value: (paste your service_role key from Supabase)

### Deploy:

1. Click "Deploy"
2. Wait 2-3 minutes...
3. 🎉 Done!

---

## Step 4: Test Your Website

### Visit Your Site:
Click the domain Vercel gives you (like `your-project.vercel.app`)

### Test Admin Login:
1. Go to: `your-project.vercel.app/admin/login`
2. Enter the email and password you created in Supabase
3. Click "Login to Dashboard"
4. You should see the admin dashboard!

### Add Content:
1. Click "Manage Classes"
2. Add a test class with a Google Meet link
3. Go to your main site and click "Join Class"
4. It should open the Google Meet link!

---

## Troubleshooting

### "Build failed" in Vercel:
- Check that all 3 environment variables are added
- Make sure there are no typos in the variable names
- Try deploying again

### "Can't log in" to admin:
- Verify you created a user in Supabase Authentication
- Check that you checked "Auto Confirm User"
- Make sure email and password are correct

### "Database error":
- Go back to Supabase SQL Editor
- Make sure all 5 SQL files ran successfully
- Check for any error messages

### Need help?
Check these files:
- `DEPLOYMENT_GUIDE.md` - Detailed instructions
- `DEPLOYMENT_CHECKLIST.md` - Step-by-step checklist
- `README.md` - Full documentation

---

## Success! 🎉

Your website is now live!

**Your URLs:**
- Website: `https://your-project.vercel.app`
- Admin: `https://your-project.vercel.app/admin/login`

**Next steps:**
1. Add your classes with Google Meet links
2. Upload gallery images
3. Update teacher profile
4. Configure site settings

**Optional:**
- Add a custom domain in Vercel settings
- Share your website link!

---

## Quick Reference

**GitHub:** https://github.com/YOUR_USERNAME/nrityangan-academy
**Supabase:** https://supabase.com/dashboard
**Vercel:** https://vercel.com/dashboard

**Admin Login:** `your-site.vercel.app/admin/login`

Save this information securely! 🔐
