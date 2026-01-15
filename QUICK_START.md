# Quick Start Guide 🚀

Get your Nrityangan Academy website live in 3 steps!

## Step 1: Push to GitHub (5 minutes)

```bash
# In your project folder, run:
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/nrityangan-academy.git
git push -u origin main
```

**Or use GitHub Desktop** (easier):
1. Download [GitHub Desktop](https://desktop.github.com/)
2. Add your project folder
3. Click "Publish repository"

📖 Detailed guide: `GITHUB_SETUP.md`

## Step 2: Set Up Supabase (10 minutes)

1. Go to [Supabase](https://supabase.com) and create a project

2. In SQL Editor, run these files in order:
   - `supabase/schema.sql`
   - `supabase/rls-policies.sql`
   - `supabase/add-site-settings.sql`
   - `supabase/add-join-link.sql`
   - `supabase/fix-policies.sql`

3. Create admin user:
   - Go to Authentication → Users
   - Click "Add User"
   - Enter email and password (save these!)

4. Get your credentials:
   - Settings → API
   - Copy: Project URL, anon key, service_role key

## Step 3: Deploy to Vercel (5 minutes)

1. Go to [Vercel](https://vercel.com) and sign in with GitHub

2. Click "Add New Project"

3. Import your GitHub repository

4. Add Environment Variables:
   ```
   NEXT_PUBLIC_SUPABASE_URL = your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY = your_anon_key
   SUPABASE_SERVICE_ROLE_KEY = your_service_role_key
   ```

5. Click "Deploy"

6. Wait 2-3 minutes... Done! 🎉

📖 Detailed guide: `DEPLOYMENT_GUIDE.md`

## After Deployment

1. Visit your site: `https://your-project.vercel.app`

2. Log in to admin: `https://your-project.vercel.app/admin/login`

3. Add your content:
   - Upload gallery images
   - Add classes with Google Meet links
   - Update teacher profile
   - Configure site settings

## Need Help?

- ✅ `DEPLOYMENT_CHECKLIST.md` - Step-by-step checklist
- 📚 `README.md` - Full documentation
- 🔧 `DEPLOYMENT_GUIDE.md` - Detailed deployment steps
- 🐙 `GITHUB_SETUP.md` - GitHub instructions
- 📝 `ADMIN_CLASS_LINKS_GUIDE.md` - Managing classes

## Common Issues

**Build fails?**
- Check environment variables are set in Vercel
- Verify all three variables are added

**Can't log in?**
- Make sure admin user exists in Supabase
- Check Supabase URL and keys are correct

**Database errors?**
- Run all SQL files in Supabase
- Check tables exist in Table Editor

## Your Project is Ready! ✨

Everything is configured and ready to deploy:
- ✅ Build successful
- ✅ All features working
- ✅ Documentation complete
- ✅ Deployment guides ready

Just follow the 3 steps above and you'll be live in 20 minutes!
