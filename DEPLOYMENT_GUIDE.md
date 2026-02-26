# 🚀 GitHub Deployment Guide

Your portfolio is ready to be deployed to GitHub Pages! Follow these steps:

## ✅ Already Completed

- ✅ Git repository initialized
- ✅ Code committed to local repository (branch: main)
- ✅ Next.js configured for static export
- ✅ GitHub Actions workflow created
- ✅ .nojekyll file added (for proper routing)

## 📋 Step-by-Step Deployment Instructions

### Step 1: Create GitHub Repository

1. Go to [GitHub](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Fill in the details:
   - **Repository name:** `PORTFOLIO` (must match this name for GitHub Pages to work)
   - **Description:** "My professional portfolio website"
   - **Visibility:** Choose Public or Private
   - ⚠️ **Do NOT initialize with README, .gitignore, or license** (we already have these)
4. Click **"Create repository"**

### Step 2: Push Your Code to GitHub

After creating the repository, GitHub will show you commands. Use these in PowerShell:

```powershell
# Navigate to your project (if not already there)
cd "C:\Users\khans\OneDrive\Desktop\New folder\PORTFOLIO"

# Add GitHub as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/PORTFOLIO.git

# Push your code to GitHub
git push -u origin main
```

**Example:** If your GitHub username is `johndoe`, the command would be:
```powershell
git remote add origin https://github.com/johndoe/PORTFOLIO.git
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **"Settings"** tab
3. In the left sidebar, click **"Pages"**
4. Under **"Build and deployment"**:
   - **Source:** Select "GitHub Actions"
5. The deployment will automatically start!

### Step 4: Wait for Deployment

1. Go to the **"Actions"** tab in your repository
2. You'll see a workflow running called "Deploy Next.js to GitHub Pages"
3. Wait for it to complete (usually 2-3 minutes)
4. Once complete, your site will be live!

### Step 5: Access Your Live Site

Your portfolio will be available at:
```
https://YOUR_USERNAME.github.io/PORTFOLIO/
```

For example: `https://johndoe.github.io/PORTFOLIO/`

## 🔄 Making Updates

After your initial deployment, whenever you want to update your portfolio:

```powershell
# Navigate to project
cd "C:\Users\khans\OneDrive\Desktop\New folder\PORTFOLIO"

# Stage all changes
git add .

# Commit changes with a message
git commit -m "Update portfolio content"

# Push to GitHub
git push origin main
```

GitHub Actions will automatically rebuild and redeploy your site!

## 🎨 Customizing Your Portfolio

Before deploying, you may want to customize:

### Personal Information

1. **Hero Section** - Edit `components/Hero.tsx`:
   - Your name
   - Title/role
   - Description

2. **About Section** - Edit `components/About.tsx`:
   - Your bio
   - Company name
   - Skills focus

3. **Skills** - Edit `components/Skills.tsx`:
   - Add/remove skills
   - Adjust proficiency levels

4. **Experience** - Edit `components/Experience.tsx`:
   - Job positions
   - Company names
   - Dates and descriptions

5. **Projects** - Edit `components/Projects.tsx`:
   - Project titles
   - Descriptions
   - Technologies used
   - GitHub and demo links

6. **Contact** - Edit `components/Contact.tsx`:
   - Email address
   - Phone number
   - Social media links (GitHub, LinkedIn, Twitter)

### Repository Name

If you want to use a different repository name:

1. Create repo with your desired name (e.g., `portfolio`, `my-website`)
2. Update `next.config.js`:
   ```javascript
   basePath: process.env.NODE_ENV === 'production' ? '/your-repo-name' : '',
   ```
3. Your site will be at: `https://YOUR_USERNAME.github.io/your-repo-name/`

## 🛠️ Troubleshooting

### GitHub Actions Fails

1. Check the **Actions** tab for error messages
2. Ensure you have enabled GitHub Pages in Settings → Pages
3. Make sure the repository name matches the `basePath` in `next.config.js`

### Site Not Loading

1. Wait 5-10 minutes after first deployment
2. Check that GitHub Pages is enabled
3. Verify the URL matches: `https://USERNAME.github.io/PORTFOLIO/`
4. Check browser console for errors

### CSS/Images Not Loading

1. Ensure `.nojekyll` file exists in your repository
2. Check that `basePath` in `next.config.js` matches your repo name
3. Clear browser cache and hard refresh (Ctrl+Shift+R)

### "404 - Page Not Found"

1. Make sure GitHub Pages source is set to "GitHub Actions"
2. Verify the deployment workflow completed successfully
3. Check that the `out` directory was created during build

## 📞 Need Help?

- GitHub Pages Docs: https://docs.github.com/en/pages
- Next.js Static Export: https://nextjs.org/docs/app/building-your-application/deploying/static-exports
- GitHub Actions: https://docs.github.com/en/actions

---

## 🎉 You're All Set!

Once deployed, share your portfolio link with potential employers and on social media! 

Good luck! 🚀
