# Questify HTML Frontend - Deployment Guide

## Quick Deployment Options

You can deploy your HTML frontend in minutes. Choose one:

---

## Option 1: Netlify (Recommended - Free) ⭐

### 1. Sign Up
- Go to [netlify.com](https://netlify.com)
- Click "Sign Up"
- Use GitHub account or email

### 2. Deploy
```bash
# Method A: Drag & Drop (Easiest)
# Go to Netlify Dashboard
# Drag the "html" folder onto the deploy area
# Done! Site is live in seconds

# Method B: CLI
npm install -g netlify-cli
cd /path/to/questify
netlify deploy --dir=html

# Method C: Connect Git
# Push your code to GitHub
# Connect repo on Netlify dashboard
# Auto-deploys on every push
```

### 3. Configure
- Update API_BASE_URL to your backend domain
- Set up environment variables if needed
- Add custom domain (optional)

---

## Option 2: Vercel (Free) 🚀

### 1. Sign Up
- Go to [vercel.com](https://vercel.com)
- Click "Sign Up with GitHub"

### 2. Deploy
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel --prod

# Or push to GitHub and connect repo on dashboard
```

### 3. Configure
- Update API endpoint
- Set environment variables
- Configure domain

---

## Option 3: GitHub Pages (Free, Static Only)

### 1. Create Repository
```bash
git init
git add html/
git commit -m "Add Questify frontend"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/questify.git
git push -u origin main
```

### 2. Enable Pages
- Go to repo Settings
- Scroll to "GitHub Pages"
- Select main branch → /html folder
- Save

### 3. Access
- Your site: `https://YOUR_USERNAME.github.io/questify/html/`

---

## Option 4: Traditional Web Host

### 1. Get Hosting
- Bluehost, GoDaddy, Hostinger, etc.
- Get FTP/SFTP access

### 2. Upload Files
```bash
# Using FTP client (FileZilla, etc.)
# Or command line:

sftp user@host.com
cd public_html
put -r html/

# Or using rsync:
rsync -avz html/ user@host.com:/public_html/
```

### 3. Access
- Your site: `https://yourdomain.com/html/index.html`

---

## Option 5: AWS S3 + CloudFront

### 1. Create S3 Bucket
```bash
aws s3 mb s3://questify-frontend
```

### 2. Upload Files
```bash
aws s3 sync html/ s3://questify-frontend/
```

### 3. Enable Static Website Hosting
```bash
aws s3 website s3://questify-frontend/ --index-document index.html
```

### 4. Add CloudFront (Optional)
- Add CDN for faster global access
- Add SSL certificate

---

## Option 6: Docker + Your Server

### 1. Create Dockerfile
```dockerfile
FROM nginx:alpine
COPY html/ /usr/share/nginx/html/
EXPOSE 80
```

### 2. Build & Run
```bash
docker build -t questify .
docker run -p 80:80 questify
```

### 3. Deploy to Server
```bash
docker push questify:latest
# Pull and run on your server
```

---

## Pre-Deployment Checklist

- [ ] Update `API_BASE_URL` in `assets/scripts.js`
- [ ] Test all pages load correctly
- [ ] Test login page
- [ ] Test form submissions
- [ ] Check links work
- [ ] Test on mobile
- [ ] Check console for errors
- [ ] Verify CSS loads
- [ ] Verify JavaScript works
- [ ] Check all images load
- [ ] Test on multiple browsers

---

## Post-Deployment

### Configure Backend Connection
1. Update API endpoint to production
2. Enable CORS on backend
3. Use HTTPS URLs
4. Test API calls work

### Monitor
- Set up error tracking (Sentry, Rollbar)
- Monitor site performance
- Check analytics
- Monitor API logs

### Optimize
- Enable gzip compression
- Add caching headers
- Minimize JavaScript/CSS
- Optimize images
- Use CDN

---

## Environment Variables

If using Netlify or Vercel, set environment variables:

```env
REACT_APP_API_URL=https://api.yourdomain.com
REACT_APP_ENVIRONMENT=production
REACT_APP_VERSION=1.0.0
```

Update in `scripts.js`:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';
```

---

## HTTPS/SSL Certificate

### Free Options:
- Let's Encrypt (free with Netlify/Vercel)
- GitHub Pages (automatic)
- AWS Certificate Manager (free)

### For Custom Domain:
Most hosting providers auto-enable HTTPS now.

---

## Domain Setup

### Point Domain to Netlify
```
Add these DNS records:
A: 75.2.60.5
CNAME: [your-site].netlify.app
```

### Point Domain to Vercel
```
A: 76.76.19.20
CNAME: cname.vercel-dns.com
```

### Point to Traditional Host
```
Follow host's DNS instructions
Usually A record to their IP
```

---

## Troubleshooting Deployments

### Pages showing 404
- Check index.html is in root
- Verify file paths are correct
- Check routing configuration

### Styling not loading
- Verify CSS file path
- Check file permissions
- Clear browser cache

### API not connecting
- Verify API_BASE_URL is correct
- Check CORS headers on backend
- Verify backend is running
- Check network tab in DevTools

### Blank page
- Check console for JavaScript errors
- Verify all scripts load
- Check HTML is valid
- Try different browser

---

## Performance Tips

### Before Deployment
```bash
# Minify CSS
npx csso html/assets/styles.css -o html/assets/styles.min.css

# Minify JavaScript
npx terser html/assets/scripts.js -o html/assets/scripts.min.js
```

### Update HTML to use minified versions
```html
<link rel="stylesheet" href="assets/styles.min.css">
<script src="assets/scripts.min.js"></script>
```

### Enable Compression
Most hosts do this automatically. Verify with:
```bash
curl -I https://yourdomain.com/html/index.html | grep gzip
```

---

## Monitoring & Analytics

### Add Analytics
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Error Tracking
```javascript
// Sentry (optional)
<script src="https://browser.sentry-cdn.com/YOUR_VERSION/bundle.min.js"></script>
<script>
  Sentry.init({ dsn: "YOUR_DSN" });
</script>
```

---

## Cost Comparison

| Platform | Cost | Bandwidth | Storage |
|----------|------|-----------|---------|
| Netlify | Free (generous) | Unlimited | 300MB |
| Vercel | Free (generous) | 100GB | Unlimited |
| GitHub Pages | Free | Unlimited | 1GB |
| S3 + CloudFront | ~$1/mo | Pay per GB | Pay per storage |
| Traditional Host | $5-20/mo | Included | Included |

---

## Recommended Setup

### Best for Beginners
→ **Netlify** (drag & drop, free, fast)

### Best for Teams
→ **Vercel** (Git integration, easy CI/CD)

### Best for Control
→ **Your own VPS** (DigitalOcean, Linode, AWS)

### Best for Budget
→ **GitHub Pages** (free, but basic)

---

## Update & Maintenance

### To update site
```bash
# Edit files locally
nano html/index.html

# Push changes
git add .
git commit -m "Update frontend"
git push origin main

# Netlify/Vercel auto-deploys
# Site updates automatically
```

### Rollback if needed
```bash
git revert <commit_id>
git push
# Previous version live
```

---

## Security Checklist

- [ ] Using HTTPS (not HTTP)
- [ ] API_BASE_URL uses HTTPS
- [ ] No sensitive data in code
- [ ] CORS configured properly
- [ ] CSP headers set
- [ ] No console.logs with sensitive data
- [ ] API tokens not hardcoded
- [ ] Environment variables configured

---

## Getting Help

### Netlify Support
- Docs: netlify.com/docs
- Community: netlify.com/community
- Support: netlify.com/support

### Vercel Support  
- Docs: vercel.com/docs
- Community: github.com/vercel/next.js/discussions
- Support: vercel.com/support

### GitHub Pages
- Docs: docs.github.com/en/pages
- Community: github.com/orgs/github/discussions

---

## Next: Deploy Your Backend

Once frontend is deployed, deploy your backend:

1. Set up backend server (Node.js, Python, etc.)
2. Use same backend guide
3. Deploy to AWS, Heroku, DigitalOcean, etc.
4. Update API_BASE_URL to production backend
5. Test all integrations

---

**Deploy today, iterate tomorrow! 🚀**
