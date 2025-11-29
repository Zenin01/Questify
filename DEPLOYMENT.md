# Questify Deployment Guide

This guide covers deploying Questify to various platforms for production.

## 🚀 Quick Deploy (Recommended)

### Vercel (Best for React Apps)

**Step 1:** Sign up at [vercel.com](https://vercel.com)

**Step 2:** Install Vercel CLI
```bash
npm install -g vercel
```

**Step 3:** Deploy
```bash
cd "/Users/abhishek/Vscode project/questify"
vercel
```

**Features:**
- ✅ Automatic HTTPS
- ✅ Edge caching
- ✅ Analytics included
- ✅ Preview deployments
- ✅ Auto-scaling
- ✅ GitHub integration

---

## 📦 All Deployment Options

### 1. Netlify (Simple & Easy)

```bash
npm run build
# Drag build/ folder to Netlify
```

Or use CLI:
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

**URL:** Your app will be at `https://[your-site].netlify.app`

---

### 2. AWS Amplify

```bash
npm install -g @aws-amplify/cli
amplify init
amplify publish
```

**Features:**
- Global CDN
- Auto-scaling
- Custom domain support
- Environment variables

---

### 3. GitHub Pages

Update `package.json`:
```json
{
  "homepage": "https://yourusername.github.io/questify"
}
```

Deploy:
```bash
npm install --save-dev gh-pages
npm run build
npm run deploy
```

---

### 4. Docker (For Any Server)

**Create Dockerfile:**
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=0 /app/build .
EXPOSE 3000
CMD ["serve", "-s", ".", "-l", "3000"]
```

**Build & Run:**
```bash
docker build -t questify:latest .
docker run -p 3000:3000 questify:latest
```

**Push to Docker Hub:**
```bash
docker tag questify:latest yourusername/questify:latest
docker push yourusername/questify:latest
```

---

### 5. DigitalOcean

**Step 1:** Create App
```bash
doctl apps create --spec app.yaml
```

**Step 2:** Create `app.yaml`:
```yaml
name: questify
services:
  - name: web
    github:
      repo: yourusername/questify
      branch: main
    build_command: npm install --legacy-peer-deps && npm run build
    http_port: 3000
    routes:
      - path: /
static_sites:
  - name: build
    source_dir: build
    routes:
      - path: /
```

---

### 6. Heroku

```bash
npm install -g heroku
heroku login
heroku create questify
git push heroku main
```

**Or use Dockerfile:**
```bash
heroku container:push web
heroku container:release web
```

---

### 7. AWS Elastic Beanstalk

```bash
npm install -g @aws-amplify/cli
eb init -p "Node.js 18 running on 64bit Amazon Linux 2" questify
eb create questify-env
eb deploy
```

---

### 8. Google Cloud Run

```bash
gcloud run deploy questify \
  --source . \
  --platform managed \
  --region us-central1
```

---

## 🔧 Pre-Deployment Checklist

### Code Quality
- [ ] No console.log() statements
- [ ] No commented code
- [ ] TypeScript strict mode enabled
- [ ] ESLint passing

### Performance
- [ ] Run `npm run build`
- [ ] Check bundle size < 200KB
- [ ] Test Lighthouse score > 90
- [ ] Test on slow 3G network

### Security
- [ ] Run `npm audit`
- [ ] Update dependencies
- [ ] Remove sensitive data
- [ ] Enable HTTPS
- [ ] Set security headers

### Testing
- [ ] Test on Chrome, Firefox, Safari, Edge
- [ ] Test on iOS and Android
- [ ] Test on 4G/5G
- [ ] Test offline mode

---

## 🌍 Environment Variables

Create `.env.production`:

```env
REACT_APP_API_URL=https://api.questify.com
REACT_APP_ENVIRONMENT=production
REACT_APP_VERSION=1.0.0
REACT_APP_GA_ID=GA_ID_HERE
```

---

## 📊 Monitoring

### Sentry (Error Tracking)

```bash
npm install @sentry/react @sentry/tracing
```

Initialize in `index.tsx`:
```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_DSN",
  environment: "production",
});
```

### Google Analytics

Add to `public/index.html`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

## 🔐 SSL/TLS Certificate

### Let's Encrypt (Free)

```bash
certbot certonly --standalone -d questify.com -d www.questify.com
```

### Automatic Renewal
```bash
certbot renew --dry-run
```

---

## 📈 Performance Optimization

### Enable Gzip Compression
```bash
# In Vercel (automatic)
# In Netlify (automatic)
# In Nginx
```

nginx.conf:
```nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript;
```

### Image Optimization

```bash
npm install sharp
```

### Caching

**In `.vercelignore`:**
```
node_modules
.git
```

---

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Use Node.js
        uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test
      - run: npm run build
      - name: Deploy to Vercel
        run: vercel --prod
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

---

## 💰 Cost Comparison

| Platform | Free Tier | Pricing | Best For |
|----------|-----------|---------|----------|
| Vercel | ✅ Yes | $20/mo | Production |
| Netlify | ✅ Yes | $19/mo | Static sites |
| GitHub Pages | ✅ Free | Free | Public projects |
| Heroku | ❌ No | $7/mo | Simple apps |
| DigitalOcean | ✅ $5/mo | $5+/mo | Full control |
| AWS | ✅ 1 year | Varies | Enterprise |

---

## 🆘 Troubleshooting

### Build fails on deployment

```bash
# Clear cache
npm cache clean --force
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
npm run build
```

### 404 on page refresh

Set up redirects in `_redirects`:
```
/*    /index.html   200
```

Or in `vercel.json`:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/"
    }
  ]
}
```

### Slow build time

- [ ] Check node version (use 18+)
- [ ] Update dependencies
- [ ] Enable caching
- [ ] Use faster package manager (pnpm)

---

## 📞 Support

- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com
- AWS: https://docs.aws.amazon.com

---

**Ready to deploy? Start with Vercel! 🚀**
