# GitHub Deployment Guide

This guide will help you deploy your portfolio website to GitHub Pages.

## Prerequisites

- GitHub account
- Git installed on your computer
- Your project is already committed to Git (✅ Done!)

## Step 1: Create GitHub Repository

### Option A: Using GitHub Website (Easiest)

1. Go to [github.com](https://github.com) and log in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Fill in the details:
   - **Repository name**: `portfolio-website` (or your preferred name)
   - **Description**: "Modern portfolio website built with Next.js, Framer Motion, and Tailwind CSS"
   - **Visibility**: Choose Public or Private
   - **DO NOT** initialize with README, .gitignore, or license (we already have these)
5. Click "Create repository"

### Option B: Using GitHub CLI (If installed)

```powershell
cd "C:\Users\khans\OneDrive\Desktop\New folder\PORTFOLIO"
gh repo create portfolio-website --public --source=. --remote=origin --push
```

## Step 2: Connect and Push Your Code

After creating the repository on GitHub, you'll see instructions. Use these commands:

```powershell
# Navigate to your project
cd "C:\Users\khans\OneDrive\Desktop\New folder\PORTFOLIO"

# Add remote origin (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/portfolio-website.git

# Rename branch to main (if needed)
git branch -M main

# Push your code
git push -u origin main
```

**Example:**
If your GitHub username is `johndoe`, the command would be:
```powershell
git remote add origin https://github.com/johndoe/portfolio-website.git
```

## Step 3: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click on **Settings** tab
3. In the left sidebar, click **Pages**
4. Under "Build and deployment":
   - **Source**: Select "GitHub Actions"
5. The GitHub Actions workflow (`.github/workflows/deploy.yml`) will automatically deploy your site

## Step 4: Update Configuration (Important!)

If your repository name is NOT `portfolio-website`, update the `next.config.js` file:

```javascript
const nextConfig = {
  reactStrictMode: true,
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/your-repo-name', // Change this to match your repo name
}
```

**Example:** If your repo is `my-awesome-portfolio`, use:
```javascript
basePath: '/my-awesome-portfolio',
```

Then commit and push:
```powershell
git add next.config.js
git commit -m "Update basePath for GitHub Pages"
git push
```

## Step 5: Access Your Deployed Site

Your site will be available at:
```
https://YOUR_USERNAME.github.io/portfolio-website/
```

Or if you used a different repo name:
```
https://YOUR_USERNAME.github.io/YOUR_REPO_NAME/
```

**Deployment time:** Usually 2-3 minutes after pushing.

## Making Updates

Whenever you want to update your portfolio:

```powershell
# Navigate to your project
cd "C:\Users\khans\OneDrive\Desktop\New folder\PORTFOLIO"

# Make your changes, then:
git add .
git commit -m "Your update message"
git push

# GitHub Actions will automatically rebuild and deploy
```

## Troubleshooting

### Issue: Links or images not working

**Solution**: Make sure you've set the correct `basePath` in `next.config.js`

### Issue: Deployment failed

**Solution**: Check the Actions tab in your GitHub repository to see the error logs

### Issue: Site shows 404

**Solution**: 
1. Wait 2-3 minutes for deployment to complete
2. Check GitHub Pages settings are correct
3. Verify the Actions workflow completed successfully

### Issue: CSS not loading

**Solution**: Clear your browser cache or try incognito mode

## Custom Domain (Optional)

To use a custom domain like `yourdomain.com`:

1. Go to repository Settings > Pages
2. Under "Custom domain", enter your domain
3. Update your DNS settings with your domain provider
4. Enable "Enforce HTTPS"

See [GitHub's custom domain documentation](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site) for detailed instructions.

## Your Deployment Checklist

- [x] Git repository initialized
- [x] Initial commit created
- [x] GitHub Actions workflow added
- [x] Next.js configured for static export
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] GitHub Pages enabled
- [ ] Site deployed and accessible

## Need Help?

- [GitHub Pages Documentation](https://docs.github.com/en/pages)
- [Next.js Static Export Guide](https://nextjs.org/docs/app/building-your-application/deploying/static-exports)
- [GitHub Actions Documentation](https://docs.github.com/en/actions)
