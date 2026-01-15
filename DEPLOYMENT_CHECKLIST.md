# Deployment Checklist ✅

Use this checklist to ensure everything is ready for deployment.

## Pre-Deployment Checklist

### 1. Code Ready
- [ ] All features working locally (`npm run dev`)
- [ ] Build succeeds (`npm run build`)
- [ ] No TypeScript errors
- [ ] All pages load correctly

### 2. Supabase Setup
- [ ] Supabase project created
- [ ] All SQL files executed in order:
  - [ ] `schema.sql`
  - [ ] `rls-policies.sql`
  - [ ] `add-site-settings.sql`
  - [ ] `add-join-link.sql`
  - [ ] `fix-policies.sql`
- [ ] Admin user created in Supabase Auth
- [ ] RLS policies enabled
- [ ] Storage bucket created (if using image uploads)

### 3. Environment Variables
- [ ] `.env.local` file exists locally
- [ ] Contains `NEXT_PUBLIC_SUPABASE_URL`
- [ ] Contains `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] Contains `SUPABASE_SERVICE_ROLE_KEY`
- [ ] `.env.local` is in `.gitignore`

### 4. GitHub Setup
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] `.gitignore` is working (no `node_modules` or `.env.local` in repo)
- [ ] Repository is accessible

## Deployment Checklist

### 5. Vercel Setup
- [ ] Vercel account created
- [ ] Repository imported to Vercel
- [ ] Environment variables added in Vercel:
  - [ ] `NEXT_PUBLIC_SUPABASE_URL`
  - [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] Build settings correct (Framework: Next.js)
- [ ] Deployment successful

### 6. Post-Deployment Testing
- [ ] Website loads: `https://your-project.vercel.app`
- [ ] Home page displays correctly
- [ ] Classes page loads
- [ ] Gallery page loads
- [ ] Reviews/Contact page loads
- [ ] Admin login page accessible: `/admin/login`
- [ ] Can log in to admin dashboard
- [ ] Admin features work:
  - [ ] Add/edit classes
  - [ ] Upload gallery images
  - [ ] View reviews
  - [ ] View contact messages
  - [ ] Update site settings

### 7. Content Setup
- [ ] Upload initial gallery images
- [ ] Add class information
- [ ] Update teacher profile
- [ ] Configure site settings
- [ ] Add Google Meet links for online classes
- [ ] Test "Join Class" buttons

### 8. Final Checks
- [ ] Mobile responsive (test on phone)
- [ ] All links work
- [ ] Forms submit correctly
- [ ] Images load properly
- [ ] No console errors
- [ ] Admin logout works

## Optional Enhancements

### Custom Domain
- [ ] Domain purchased
- [ ] DNS configured in Vercel
- [ ] SSL certificate active
- [ ] Domain redirects working

### SEO
- [ ] Meta descriptions added
- [ ] Open Graph images set
- [ ] Sitemap generated
- [ ] Google Analytics added (if needed)

### Performance
- [ ] Images optimized
- [ ] Lighthouse score checked
- [ ] Loading times acceptable

## Quick Commands Reference

```bash
# Test locally
npm run dev

# Build for production
npm run build

# Check for errors
npm run lint

# Push to GitHub
git add .
git commit -m "Your message"
git push
```

## Troubleshooting

If something doesn't work:

1. **Build fails in Vercel:**
   - Check build logs in Vercel dashboard
   - Verify all dependencies in `package.json`
   - Ensure environment variables are set

2. **Admin login fails:**
   - Verify Supabase credentials
   - Check admin user exists
   - Test Supabase connection

3. **Database errors:**
   - Verify all SQL files ran successfully
   - Check RLS policies
   - Ensure tables exist

4. **Images not loading:**
   - Check Supabase Storage setup
   - Verify image URLs
   - Check CORS settings

## Support Files

- `README.md` - Project overview
- `GITHUB_SETUP.md` - How to push to GitHub
- `DEPLOYMENT_GUIDE.md` - Detailed deployment steps
- `ADMIN_CLASS_LINKS_GUIDE.md` - Managing class links
- `.env.example` - Environment variables template

## Success! 🎉

When all items are checked, your website is live and ready!

**Your URLs:**
- Website: `https://your-project.vercel.app`
- Admin: `https://your-project.vercel.app/admin/login`

Remember to save your admin credentials securely!
