# 2048 Game - Website Deployment Guide

Complete guide to deploy your 2048 game to the web for free or low cost.

---

## Table of Contents

1. [Quick Comparison](#1-quick-comparison)
2. [Option A: GitHub Pages (Free)](#2-option-a-github-pages-free)
3. [Option B: Netlify (Free)](#3-option-b-netlify-free)
4. [Option C: Vercel (Free)](#4-option-c-vercel-free)
5. [Option D: Firebase Hosting (Free)](#5-option-d-firebase-hosting-free)
6. [Option E: Cloudflare Pages (Free)](#6-option-e-cloudflare-pages-free)
7. [Option F: Traditional Web Hosting](#7-option-f-traditional-web-hosting)
8. [Custom Domain Setup](#8-custom-domain-setup)
9. [Deployment Automation](#9-deployment-automation)
10. [Post-Deployment Checklist](#10-post-deployment-checklist)

---

## 1. Quick Comparison

| Platform | Cost | Custom Domain | HTTPS | Build Time | Best For |
|----------|------|---------------|-------|------------|----------|
| **GitHub Pages** | Free | Yes | Yes | Instant | Developers, simple sites |
| **Netlify** | Free | Yes | Yes | ~1 min | Most features, forms, functions |
| **Vercel** | Free | Yes | Yes | ~1 min | React/Next.js, serverless |
| **Firebase** | Free | Yes | Yes | ~1 min | Google ecosystem, apps |
| **Cloudflare** | Free | Yes | Yes | ~2 min | Performance, CDN |
| **Railway/Render** | Free tier | Yes | Yes | ~2 min | Backend + frontend |

**Recommendation**: Use **GitHub Pages** for simplest setup or **Netlify** for more features.

---

## 2. Option A: GitHub Pages (Free)

Fastest deployment from your existing repository.

### Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `2048` (or any name)
3. Visibility: Public (required for free GitHub Pages)
4. Click **"Create repository"**

### Step 2: Upload Your Game

**Option 1: Using Git commands**
```bash
# Navigate to your project
cd /Users/kaleb/CascadeProjects/2048

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit of 2048 game"

# Connect to GitHub (replace YOURNAME with your GitHub username)
git remote add origin https://github.com/YOURNAME/2048.git

# Push
git push -u origin main
```

**Option 2: Using GitHub Desktop (Easier)**
1. Download GitHub Desktop: https://desktop.github.com
2. Sign in with GitHub account
3. Add local repository → Select `/Users/kaleb/CascadeProjects/2048`
4. Publish repository

**Option 3: Drag & Drop (Simplest)**
1. Go to your new GitHub repo
2. Click **"Uploading an existing file"**
3. Drag and drop files from `2048/` folder
4. Click **"Commit changes"**

### Step 3: Enable GitHub Pages

1. Go to your repo on GitHub
2. Click **Settings** tab
3. Scroll to **Pages** section (left sidebar)
4. Under **"Build and deployment"**:
   - Source: **Deploy from a branch**
   - Branch: **main** / **(root)**
5. Click **Save**

### Step 4: Access Your Game

Wait 1-2 minutes, then visit:
```
https://YOURNAME.github.io/2048/2048/home.html
```

Or if you rename repo to `YOURNAME.github.io`:
```
https://YOURNAME.github.io/2048/home.html
```

### GitHub Pages Tips

**Custom Domain** (optional):
1. Buy domain from Namecheap/GoDaddy
2. Add `CNAME` file to repo with your domain
3. Configure DNS (see Section 8)

**Project Structure for GitHub Pages:**
```
2048/                     ← Repo root
├── 2048/                 ← Game folder
│   ├── home.html
│   ├── game.html
│   ├── game.js
│   └── style.css
├── index.html            ← Redirect to game (optional)
└── README.md
```

**Create redirect index.html:**
```html
<!DOCTYPE html>
<html>
<head>
    <meta http-equiv="refresh" content="0; url=2048/home.html">
</head>
<body>
    <p>Redirecting to <a href="2048/home.html">2048 Game</a>...</p>
</body>
</html>
```

---

## 3. Option B: Netlify (Free)

Most features, easy drag-and-drop deployment.

### Step 1: Sign Up

1. Go to https://www.netlify.com
2. Sign up with GitHub (recommended) or email

### Step 2: Deploy

**Option 1: Drag & Drop (Fastest)**
1. Go to https://app.netlify.com/drop
2. Drag your `2048/` folder onto the page
3. Done! Your site is live instantly

**Option 2: Git Repository (Auto-deploy)**
1. Click **"Add new site"** → **"Import an existing project"**
2. Select GitHub
3. Authorize Netlify
4. Select your `2048` repo
5. Build settings:
   - Build command: (leave empty, no build needed)
   - Publish directory: `2048`
6. Click **"Deploy site"**

### Step 3: Custom Domain (Optional)

1. Go to **Site settings** → **Domain management**
2. Click **"Add custom domain"**
3. Enter your domain (e.g., `play2048.com`)
4. Follow DNS instructions (see Section 8)

### Netlify Features

- **Forms**: Add contact forms without backend
- **Functions**: Serverless functions if needed later
- **Branch deploys**: Preview deploys for pull requests
- **Analytics**: Basic visitor stats
- **Identity**: User authentication (if needed)

---

## 4. Option C: Vercel (Free)

Best if you plan to add React/Next.js later.

### Step 1: Sign Up

1. Go to https://vercel.com
2. Sign up with GitHub

### Step 2: Deploy

1. Click **"Add New..."** → **"Project"**
2. Import GitHub repository
3. Configure:
   - Framework preset: **Other**
   - Build command: (empty)
   - Output directory: `2048`
4. Click **"Deploy"**

### Step 3: Custom Domain

1. Go to project settings
2. Click **"Domains"**
3. Add your domain
4. Configure DNS (see Section 8)

---

## 5. Option D: Firebase Hosting (Free)

Good if you're already using Google services.

### Step 1: Install Firebase CLI

```bash
# Install Firebase tools
npm install -g firebase-tools

# Login
firebase login
```

### Step 2: Initialize Project

```bash
cd /Users/kaleb/CascadeProjects/2048

# Initialize
firebase init hosting

# Answer prompts:
# ? Are you ready to proceed? Yes
# ? Select a default Firebase project (create new)
# ? What do you want to use as your public directory? 2048
# ? Configure as a single-page app? No
# ? Set up automatic builds and deploys with GitHub? (optional)
```

### Step 3: Deploy

```bash
firebase deploy
```

Your game will be at: `https://YOUR-PROJECT.web.app`

### Automated Deploys

Set up GitHub Actions for automatic deploys on push:

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy to Firebase
on:
  push:
    branches: [ main ]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm install -g firebase-tools
      - run: firebase deploy --token "${{ secrets.FIREBASE_TOKEN }}"
        env:
          FIREBASE_TOKEN: ${{ secrets.FIREBASE_TOKEN }}
```

---

## 6. Option E: Cloudflare Pages (Free)

Best for performance and global CDN.

### Step 1: Sign Up

1. Go to https://pages.cloudflare.com
2. Sign up (or use existing Cloudflare account)

### Step 2: Deploy

1. Click **"Create a project"**
2. Connect to GitHub
3. Select your `2048` repo
4. Configure:
   - Framework preset: **None**
   - Build command: (empty)
   - Build output directory: `/2048`
5. Click **"Save and Deploy"**

### Benefits

- 200+ edge locations worldwide
- Automatic HTTPS
- DDoS protection
- Analytics included

---

## 7. Option F: Traditional Web Hosting

If you already have web hosting or prefer cPanel/Plesk.

### Upload Methods

**Option 1: FTP Client**
```
Host: ftp.yourdomain.com
Username: your_username
Password: your_password
Port: 21 (or 22 for SFTP)
```

Recommended clients:
- FileZilla (Free): https://filezilla-project.org
- Cyberduck (Free): https://cyberduck.io

**Option 2: File Manager**
1. Log into cPanel/Plesk
2. Open File Manager
3. Navigate to `public_html/` folder
4. Upload game files

**Option 3: SCP/SFTP (Command line)**
```bash
# Using SCP
scp -r /Users/kaleb/CascadeProjects/2048/2048/* user@yourdomain.com:/var/www/html/

# Using rsync
rsync -avz /Users/kaleb/CascadeProjects/2048/2048/ user@yourdomain.com:/var/www/html/
```

### Hosting Providers

| Provider | Cost | Features |
|----------|------|----------|
| **Namecheap** | $2-4/month | Cheap, includes domain |
| **Bluehost** | $3-5/month | WordPress focused |
| **SiteGround** | $4-6/month | Good support |
| **DigitalOcean** | $6/month | VPS, full control |
| **AWS S3** | ~$1-2/month | Pay per use |

---

## 8. Custom Domain Setup

Buy a domain and point it to your game.

### Step 1: Buy Domain

Recommended registrars:
- **Namecheap**: https://namecheap.com (~$10/year)
- **Google Domains**: https://domains.google (~$12/year)
- **Cloudflare**: https://cloudflare.com/registrar (wholesale pricing)

Good domain ideas:
- `play2048.com`
- `2048game.io`
- `merge2048.app`
- `puzzle2048.net`

### Step 2: Configure DNS

**For GitHub Pages:**

1. Add `CNAME` file to repo root with your domain
2. In your domain's DNS settings, add:
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   Value: 185.199.109.153
   Value: 185.199.110.153
   Value: 185.199.111.153
   ```
   ```
   Type: CNAME
   Name: www
   Value: YOURNAME.github.io
   ```

**For Netlify:**

1. Go to Netlify site settings → Domain management
2. Click "Add custom domain"
3. Add DNS records provided by Netlify (usually CNAME)

**For Vercel:**

1. Add domain in Vercel dashboard
2. Add A record pointing to: `76.76.21.21`

### Step 3: Enable HTTPS

Most platforms provide free SSL automatically:
- GitHub Pages: Automatic
- Netlify: Toggle "Force HTTPS" in settings
- Vercel: Automatic
- Cloudflare: Automatic

**Custom certificate** (if needed):
- Use Let's Encrypt (free): https://letsencrypt.org
- Or buy from Namecheap, Cloudflare

---

## 9. Deployment Automation

### GitHub Actions (Auto-deploy on push)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy 2048 Game

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - name: Checkout
      uses: actions/checkout@v3
    
    # For GitHub Pages (automatic, no action needed)
    # GitHub Pages auto-deploys from main branch
    
    # For Netlify
    - name: Deploy to Netlify
      uses: nwtgck/actions-netlify@v2.0
      with:
        publish-dir: './2048'
        production-branch: main
        github-token: ${{ secrets.GITHUB_TOKEN }}
        deploy-message: "Deploy from GitHub Actions"
      env:
        NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
        NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
    
    # For Firebase
    - name: Deploy to Firebase
      uses: w9jds/firebase-action@master
      with:
        args: deploy --only hosting
      env:
        FIREBASE_TOKEN: ${{ secrets.FIREBASE_TOKEN }}
```

### Add Secrets to GitHub

1. Go to GitHub repo → Settings → Secrets and variables → Actions
2. Add secrets:
   - `NETLIFY_AUTH_TOKEN`: From Netlify settings
   - `NETLIFY_SITE_ID`: From Netlify site settings
   - `FIREBASE_TOKEN`: Run `firebase login:ci` locally

---

## 10. Post-Deployment Checklist

### Immediate Checks (First 5 minutes)

- [ ] Site loads without errors
- [ ] All game files loaded (check DevTools Network tab)
- [ ] Swipe/keyboard controls work
- [ ] Scores save correctly
- [ ] HTTPS is working (padlock icon)

### Testing (First hour)

- [ ] Test on mobile browser (iOS Safari, Android Chrome)
- [ ] Test on desktop (Chrome, Firefox, Safari)
- [ ] Test all grid sizes
- [ ] Test game over detection
- [ ] Check page load speed (should be < 3 seconds)

### SEO & Sharing (First day)

- [ ] Add Open Graph meta tags:
```html
<head>
    <meta property="og:title" content="2048 Game">
    <meta property="og:description" content="Play the classic 2048 puzzle game">
    <meta property="og:image" content="https://yourdomain.com/preview.png">
    <meta property="og:url" content="https://yourdomain.com">
    <meta name="twitter:card" content="summary_large_image">
</head>
```

- [ ] Create preview image (1200x630)
- [ ] Add favicon
- [ ] Submit to Google Search Console

### Performance Optimization

**Enable gzip compression** (if using traditional hosting):
Add to `.htaccess`:
```apache
<IfModule mod_deflate.c>
    AddOutputFilterByType DEFLATE text/html text/css application/javascript
</IfModule>
```

**Cache static assets**:
```apache
<IfModule mod_expires.c>
    ExpiresActive On
    ExpiresByType text/css "access plus 1 year"
    ExpiresByType application/javascript "access plus 1 year"
</IfModule>
```

---

## Troubleshooting

### "404 Page Not Found"

**GitHub Pages:**
- Ensure repository is Public
- Wait 5 minutes after first push
- Check that files are in correct location

**Netlify/Vercel:**
- Verify publish directory setting
- Check for case sensitivity issues

### "Mixed Content" Errors

If using HTTPS but getting HTTP errors:
- Update all links to use `https://`
- Or use protocol-relative URLs: `//domain.com`

### Game Not Working

1. Check browser console for errors (F12 → Console)
2. Verify all files uploaded (check Network tab)
3. Ensure `game.js` and `style.css` are accessible
4. Try hard refresh: Ctrl+Shift+R (or Cmd+Shift+R on Mac)

### Slow Loading

- Enable gzip compression
- Add cache headers
- Optimize images (if any)
- Use CDN (Cloudflare)

---

## Advanced: Multi-Environment Setup

### Development → Staging → Production

```
main branch → GitHub Pages (dev)
  ↓
staging branch → Netlify (staging.yourdomain.com)
  ↓
production branch → Netlify (yourdomain.com)
```

**Workflow:**
1. Develop on `main`, auto-deploys to GitHub Pages
2. Create PR to `staging` for testing
3. Merge to `production` when ready

---

## Quick Reference Commands

```bash
# Deploy to GitHub Pages (automatic after push)
git add .
git commit -m "Update game"
git push origin main

# Deploy to Firebase
firebase deploy

# Deploy to Netlify CLI
netlify deploy --prod --dir=2048

# Sync to server
rsync -avz 2048/ user@server:/var/www/html/
```

---

## Summary

| If you want... | Use... |
|----------------|--------|
| Easiest setup | GitHub Pages |
| Most features | Netlify |
| Best performance | Cloudflare Pages |
| Google ecosystem | Firebase |
| Full control | Traditional hosting |

**Recommended path:**
1. Start with **GitHub Pages** (free, instant)
2. Add **custom domain** when ready ($10/year)
3. Move to **Netlify** if you need forms/functions

---

**Deploy your game now! 🚀**
