# AWS Amplify Deployment Guide

Complete guide to deploying your Next.js portfolio to AWS Amplify.

## Prerequisites

- [ ] AWS Account ([Sign up here](https://aws.amazon.com/))
- [ ] GitHub account with your code pushed
- [ ] All customization completed (see CUSTOMIZATION.md)
- [ ] Project builds successfully (`npm run build`)

## Step 1: Prepare Your Repository

### 1.1 Initialize Git (if not already done)

```bash
git init
```

### 1.2 Create a .gitignore file

Make sure your `.gitignore` includes:

```
# dependencies
/node_modules
/.pnp
.pnp.js

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts
```

### 1.3 Commit and Push to GitHub

```bash
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
git push -u origin main
```

## Step 2: Connect to AWS Amplify

### 2.1 Access Amplify Console

1. Log in to [AWS Console](https://console.aws.amazon.com/)
2. Search for "Amplify" in the services search bar
3. Click on "AWS Amplify"

### 2.2 Create New App

1. Click **"New app"** → **"Host web app"**
2. Select **"GitHub"** as your git provider
3. Click **"Continue"**

### 2.3 Authorize GitHub

1. Click **"Authorize AWS Amplify"**
2. Grant Amplify access to your repositories
3. Select your portfolio repository
4. Select the **main** branch
5. Click **"Next"**

## Step 3: Configure Build Settings

### 3.1 App Name

Give your app a meaningful name (e.g., "my-portfolio")

### 3.2 Build Settings

Amplify will auto-detect Next.js. The default build settings should work:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
      - .next/cache/**/*
```

### 3.3 Advanced Settings (Optional)

If needed, you can add environment variables:
- Click **"Advanced settings"**
- Add any environment variables your app needs
- For this portfolio, none are required by default

### 3.4 Deploy

1. Click **"Next"**
2. Review your settings
3. Click **"Save and deploy"**

## Step 4: Monitor Deployment

### 4.1 Build Process

Watch the build progress through these stages:
1. **Provision** - Setting up build environment
2. **Build** - Running npm install and build
3. **Deploy** - Deploying to Amplify hosting
4. **Verify** - Final checks

This typically takes 3-5 minutes.

### 4.2 Access Your Site

Once deployed:
1. You'll see a success message
2. Your site URL will be displayed (e.g., `https://main.d1a2b3c4d5e6f7.amplifyapp.com`)
3. Click the URL to view your live portfolio

## Step 5: Custom Domain (Optional)

### 5.1 Add Domain

1. In Amplify Console, click **"Domain management"**
2. Click **"Add domain"**
3. Enter your domain name (e.g., `yourname.com`)
4. Click **"Configure domain"**

### 5.2 Configure DNS

You have two options:

**Option A: Using Route 53 (AWS DNS)**
- Amplify will automatically configure DNS
- Click **"Set up with Route 53"**

**Option B: Using External DNS Provider**
1. Amplify will provide DNS records (CNAME or ANAME)
2. Go to your domain registrar (GoDaddy, Namecheap, etc.)
3. Add the provided DNS records
4. Wait for DNS propagation (can take 24-48 hours)

### 5.3 SSL Certificate

AWS Amplify automatically provisions and manages SSL certificates for your domain.

### 5.4 Update Metadata Base

After getting your domain, update `app/layout.tsx`:

```tsx
export const metadata: Metadata = {
  metadataBase: new URL('https://yourdomain.com'), // Update this
  // ...
};
```

Commit and push the change:

```bash
git add app/layout.tsx
git commit -m "Update metadata base URL"
git push
```

## Step 6: Configure Automatic Deployments

Automatic deployments are enabled by default! Every time you push to your main branch, Amplify will automatically:
1. Pull the latest code
2. Run the build
3. Deploy the changes
4. Update your live site

### Deploying Updates

To update your portfolio:

```bash
# Make your changes
git add .
git commit -m "Update project content"
git push
```

That's it! Amplify handles the rest.

## Step 7: Additional Configuration

### 7.1 Branch Deployments

To create preview environments for different branches:

1. Go to **"App settings"** → **"Branch deployments"**
2. Click **"Connect branch"**
3. Select a branch (e.g., `develop`)
4. Each branch gets its own URL

### 7.2 Access Control

To password-protect your site during development:

1. Go to **"App settings"** → **"Access control"**
2. Enable access control
3. Set username and password
4. Visitors will need credentials to view the site

### 7.3 Redirects and Rewrites

If needed, configure redirects:

1. Go to **"App settings"** → **"Rewrites and redirects"**
2. Add rules as needed

For Next.js, the default rules work well.

### 7.4 Performance Monitoring

Enable monitoring to track your site's performance:

1. Go to **"Monitoring"**
2. View metrics like:
   - Page load times
   - Traffic patterns
   - Error rates

## Troubleshooting

### Build Fails

**Issue**: Build fails with module errors

**Solution**:
```bash
# Test locally first
npm run build

# If it works locally, check Amplify build settings
# Make sure Node version matches (Amplify uses Node 18 by default)
```

**Issue**: "gray-matter" not found

**Solution**: Make sure `gray-matter` is in `dependencies`, not `devDependencies` in `package.json`

### Images Not Loading

**Issue**: Pexels images not displaying

**Solution**:
1. Check image URLs are correct
2. Ensure URLs include `?auto=compress&cs=tinysrgb&w=800`
3. Check browser console for CORS errors

### Custom Domain Not Working

**Issue**: Custom domain shows error

**Solution**:
1. Verify DNS records are correct
2. Wait 24-48 hours for DNS propagation
3. Check SSL certificate status in Amplify Console

### Slow Build Times

**Issue**: Builds take too long

**Solution**:
1. Enable build caching (should be on by default)
2. Consider reducing number of dependencies
3. Use Amplify's compute settings to increase build resources

## Best Practices

1. **Test Locally First**: Always run `npm run build` locally before pushing
2. **Use Environment Variables**: Store secrets in Amplify's environment variables, not in code
3. **Enable Monitoring**: Keep track of your site's performance
4. **Use Branch Previews**: Test major changes in a separate branch first
5. **Regular Updates**: Keep dependencies updated with `npm update`

## Costs

AWS Amplify pricing (as of 2024):
- **Free Tier**:
  - 1,000 build minutes per month
  - 15 GB served per month
  - 5 GB stored per month

- **Beyond Free Tier**:
  - Build minutes: $0.01 per minute
  - Data transfer: $0.15 per GB
  - Storage: $0.023 per GB

For a personal portfolio, you'll likely stay within the free tier.

## Monitoring Your Usage

1. Go to **"Billing"** in AWS Console
2. Set up billing alerts to notify you if costs exceed expectations
3. Recommended: Set alert at $5 and $10

## Next Steps

- [ ] Deploy your portfolio
- [ ] Test all links work on live site
- [ ] Share your portfolio URL
- [ ] Set up Google Analytics (optional)
- [ ] Submit to search engines
- [ ] Share on LinkedIn and social media

## Resources

- [AWS Amplify Documentation](https://docs.amplify.aws/)
- [Next.js on Amplify](https://docs.amplify.aws/guides/hosting/nextjs/)
- [Custom Domains Guide](https://docs.amplify.aws/guides/hosting/custom-domains/)

## Getting Help

If you encounter issues:
1. Check [Amplify Discord](https://discord.gg/amplify)
2. Search [Stack Overflow](https://stackoverflow.com/questions/tagged/aws-amplify)
3. Review [AWS Amplify GitHub Issues](https://github.com/aws-amplify/amplify-hosting/issues)

---

Congratulations! Your portfolio is now live on AWS Amplify.
