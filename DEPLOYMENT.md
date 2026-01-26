# Deployment Guide for MechAgrinics

This guide covers deploying the MechAgrinics IoT Agricultural Control App to various hosting platforms.

## 📋 Pre-Deployment Checklist

- [ ] Test the app locally (`pnpm dev`)
- [ ] Build successfully (`pnpm build`)
- [ ] Preview build locally (`pnpm preview`)
- [ ] Configure environment variables (if needed)
- [ ] Update ESP32 connection settings (if using real hardware)
- [ ] Test on different devices and browsers

## 🚀 Deployment Options

### Option 1: Netlify (Recommended for Beginners)

Netlify offers the easiest deployment with automatic builds and free hosting.

#### Method A: Netlify CLI

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login to Netlify**
   ```bash
   netlify login
   ```

3. **Initialize and Deploy**
   ```bash
   # Build the project
   pnpm build
   
   # Deploy to production
   netlify deploy --prod
   ```

4. **Follow the prompts**
   - Choose "Create & configure a new site"
   - Select your team
   - Enter a site name (or use auto-generated)
   - Publish directory: `dist`

#### Method B: Netlify Git Integration

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to [Netlify](https://app.netlify.com/)
3. Click "Add new site" → "Import an existing project"
4. Connect your Git provider
5. Select your repository
6. Build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
7. Click "Deploy site"

**Netlify Features:**
- ✅ Free HTTPS
- ✅ Automatic deployments on git push
- ✅ Deploy previews for PRs
- ✅ Custom domain support
- ✅ Edge functions available

---

### Option 2: Vercel

Vercel is optimized for modern web apps with excellent performance.

#### Method A: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts**
   - Set up and deploy? Yes
   - Which scope? Select your account
   - Link to existing project? No
   - Project name: (enter name)
   - Directory: ./
   - Override settings? No

4. **Deploy to Production**
   ```bash
   vercel --prod
   ```

#### Method B: Vercel Git Integration

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to [Vercel](https://vercel.com/)
3. Click "Add New" → "Project"
4. Import your repository
5. Framework preset: Vite
6. Click "Deploy"

**Vercel Features:**
- ✅ Global CDN
- ✅ Automatic HTTPS
- ✅ Git integration
- ✅ Serverless functions
- ✅ Analytics

---

### Option 3: GitHub Pages

Free hosting for static sites via GitHub.

1. **Install gh-pages package**
   ```bash
   npm install --save-dev gh-pages
   ```

2. **Update package.json**
   Add to scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d dist"
   ```

3. **Update vite.config.ts**
   Add base URL:
   ```typescript
   export default defineConfig({
     base: '/repository-name/', // Your repo name
     // ... rest of config
   })
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to repository Settings
   - Pages section
   - Source: gh-pages branch
   - Save

**Access your site at:** `https://username.github.io/repository-name/`

---

### Option 4: Firebase Hosting

Google's Firebase offers fast and secure hosting.

1. **Install Firebase CLI**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase**
   ```bash
   firebase login
   ```

3. **Initialize Firebase**
   ```bash
   firebase init hosting
   ```
   
   Configure:
   - Public directory: `dist`
   - Single-page app: Yes
   - GitHub integration: (optional)

4. **Build and Deploy**
   ```bash
   pnpm build
   firebase deploy
   ```

**Firebase Features:**
- ✅ Free SSL certificate
- ✅ Global CDN
- ✅ Custom domain
- ✅ Integration with Firebase services

---

### Option 5: AWS S3 + CloudFront

For production deployments with full control.

1. **Create S3 Bucket**
   - Go to AWS S3 Console
   - Create bucket with public access
   - Enable static website hosting

2. **Build the Project**
   ```bash
   pnpm build
   ```

3. **Upload to S3**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

4. **Create CloudFront Distribution**
   - Origin: S3 bucket
   - Default root object: index.html
   - Error pages: Redirect 404 to /index.html

5. **Configure Route 53** (optional)
   - Create hosted zone
   - Add A record pointing to CloudFront

---

### Option 6: DigitalOcean App Platform

Easy deployment with scaling options.

1. **Push code to Git**
   ```bash
   git push origin main
   ```

2. **Create App on DigitalOcean**
   - Go to [DigitalOcean Apps](https://cloud.digitalocean.com/apps)
   - Click "Create App"
   - Connect GitHub/GitLab
   - Select repository

3. **Configure**
   - Type: Static Site
   - Build command: `npm run build`
   - Output directory: `dist`

4. **Deploy**
   - Review and click "Create Resources"

---

## 🔧 Environment Variables

For production deployment, set these environment variables:

```bash
VITE_ESP32_IP=192.168.4.1
VITE_MOCK_MODE=false
VITE_POLLING_INTERVAL=1000
```

### Setting Environment Variables:

**Netlify:**
- Site settings → Environment variables

**Vercel:**
- Project settings → Environment Variables

**GitHub Pages:**
- Not supported (use build-time variables)

**Firebase:**
- Use `.env.production` file

---

## 🌐 Custom Domain Setup

### Netlify
1. Go to Domain settings
2. Add custom domain
3. Update DNS records as instructed

### Vercel
1. Go to Project settings → Domains
2. Add domain
3. Configure DNS

### CloudFront
1. Request SSL certificate in ACM
2. Add alternate domain name (CNAME)
3. Update Route 53 records

---

## 🔒 Security Best Practices

1. **Enable HTTPS** - All platforms provide free SSL
2. **Set Security Headers** - Use `netlify.toml` or platform config
3. **Environment Variables** - Never commit `.env` files
4. **CORS Configuration** - Configure for ESP32 communication
5. **Rate Limiting** - Implement for API endpoints

---

## 📊 Performance Optimization

1. **Enable Compression**
   - Most platforms do this automatically
   - Verify gzip/brotli is enabled

2. **Cache Headers**
   - Static assets: 1 year
   - HTML: No cache or short cache

3. **CDN Configuration**
   - Use edge locations close to users
   - Enable auto-minification

4. **Image Optimization**
   - Use modern formats (WebP)
   - Lazy load images

---

## 🐛 Troubleshooting

### Build Fails

```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm build
```

### Routes Not Working (404 on refresh)

Add redirects configuration:
- **Netlify:** Already configured in `netlify.toml`
- **Vercel:** Already configured in `vercel.json`
- **Others:** Configure SPA fallback to index.html

### Environment Variables Not Working

- Prefix with `VITE_` (required for Vite)
- Rebuild after changing env vars
- Check platform-specific syntax

### ESP32 Connection Issues

- CORS must be enabled on ESP32
- Use HTTPS with valid certificate
- Check firewall settings

---

## 📱 Progressive Web App (PWA)

To add PWA support:

1. **Install plugin**
   ```bash
   pnpm add -D vite-plugin-pwa
   ```

2. **Update vite.config.ts**
   ```typescript
   import { VitePWA } from 'vite-plugin-pwa'
   
   plugins: [
     VitePWA({
       registerType: 'autoUpdate',
       manifest: {
         name: 'MechAgrinics',
         short_name: 'MechAgrinics',
         theme_color: '#5CB85C',
         icons: [/* icon config */]
       }
     })
   ]
   ```

---

## 📈 Monitoring & Analytics

### Add Google Analytics

1. Get tracking ID from Google Analytics
2. Add to `index.html`:
   ```html
   <script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
   ```

### Error Tracking

Consider adding:
- **Sentry** - Error tracking
- **LogRocket** - Session replay
- **Mixpanel** - User analytics

---

## ✅ Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All pages are accessible
- [ ] Mobile responsive
- [ ] Dark mode works
- [ ] Forms submit properly
- [ ] Images load
- [ ] ESP32 connection works (if applicable)
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Analytics tracking
- [ ] Performance tested (Lighthouse)

---

## 🆘 Need Help?

- **Netlify Docs:** https://docs.netlify.com/
- **Vercel Docs:** https://vercel.com/docs
- **Vite Docs:** https://vitejs.dev/guide/
- **GitHub Issues:** Open an issue in the repository

---

**Happy Deploying! 🚀**
