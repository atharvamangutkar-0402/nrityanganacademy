# Deployment Guide - Nrityangan Academy

## Prerequisites

1. ✅ GitHub account
2. ✅ Vercel account (free tier works)
3. ✅ Supabase project set up
4. ✅ All database tables created
5. ✅ At least one admin user created in Supabase

## Step 1: Prepare Your Code

1. Make sure all changes are committed:
```bash
git add .
git commit -m "Ready for deployment"
```

2. Create a new GitHub repository (if not already done)

3. Push your code:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git branch -M main
git push -u origin main
```

## Step 2: Set Up Supabase Database

1. Go to your Supabase project: https://app.supabase.com

2. Navigate to SQL Editor

3. Run these SQL files in order:
   - `supabase/schema.sql`
   - `supabase/rls-policies.sql`
   - `supabase/add-site-settings.sql`
   - `supabase/add-join-link.sql`
   - `supabase/fix-policies.sql`

4. Create an admin user:
   - Go to Authentication → Users
   - Click "Add User"
   - Enter email and password
   - Save the credentials securely

## Step 3: Deploy to Vercel

1. Go to [Vercel](https://vercel.com) and sign in

2. Click "Add New Project"

3. Import your GitHub repository

4. Configure your project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: .next

5. Add Environment Variables:
   Click "Environment Variables" and add:
   
   ```
   NEXT_PUBLIC_SUPABASE_URL = your_supabase_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY = your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY = your_service_role_key
   ```

   Get these from: Supabase Project → Settings → API

6. Click "Deploy"

## Step 4: Post-Deployment Setup

1. Once deployed, visit your site: `https://your-project.vercel.app`

2. Test the admin login: `https://your-project.vercel.app/admin/login`

3. Upload initial content:
   - Gallery images
   - Class information
   - Teacher profile
   - Site settings

## Step 5: Configure Custom Domain (Optional)

1. In Vercel, go to your project → Settings → Domains

2. Add your custom domain

3. Follow Vercel's instructions to update your DNS records

## Troubleshooting

### Build Fails

- Check that all dependencies are in `package.json`
- Verify environment variables are set correctly
- Check build logs in Vercel dashboard

### Admin Login Not Working

- Verify Supabase URL and keys are correct
- Check that admin user exists in Supabase Auth
- Ensure RLS policies are enabled

### Images Not Loading

- Check Supabase Storage bucket is public
- Verify image URLs in database
- Check browser console for errors

### Database Connection Issues

- Verify environment variables in Vercel
- Check Supabase project is active
- Ensure RLS policies allow public read access

## Environment Variables Checklist

Make sure these are set in Vercel:

- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] `SUPABASE_SERVICE_ROLE_KEY`

## Security Checklist

- [ ] `.env.local` is in `.gitignore`
- [ ] RLS policies are enabled on all tables
- [ ] Admin routes are protected
- [ ] Service role key is only in environment variables
- [ ] CORS is configured in Supabase if needed

## Updating Your Site

1. Make changes locally
2. Test thoroughly: `npm run dev`
3. Commit changes: `git add . && git commit -m "Your message"`
4. Push to GitHub: `git push`
5. Vercel will automatically redeploy

## Support

If you encounter issues:
1. Check Vercel deployment logs
2. Check browser console for errors
3. Verify Supabase connection
4. Review this guide again

## Quick Commands

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Check for errors
npm run lint
```

## Success! 🎉

Your Nrityangan Academy website is now live!

- Website: https://your-project.vercel.app
- Admin: https://your-project.vercel.app/admin/login
