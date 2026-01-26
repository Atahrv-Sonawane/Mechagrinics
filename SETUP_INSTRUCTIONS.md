# Complete Setup Instructions for MechAgrinics

This guide will walk you through setting up and running MechAgrinics on your local machine.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Installation](#installation)
3. [Running Locally](#running-locally)
4. [Building for Production](#building-for-production)
5. [Deployment](#deployment)
6. [Troubleshooting](#troubleshooting)

---

## 1. Prerequisites

Before you begin, ensure you have the following installed:

### Required Software

| Software | Version | Download Link |
|----------|---------|---------------|
| Node.js | 18.x or higher | [nodejs.org](https://nodejs.org/) |
| pnpm | 8.x or higher | Auto-installed by setup script |
| Git | Latest | [git-scm.com](https://git-scm.com/) |

### Verify Installation

Open a terminal/command prompt and run:

```bash
# Check Node.js
node --version
# Should output: v18.x.x or higher

# Check npm (comes with Node.js)
npm --version
```

---

## 2. Installation

### Option A: Automatic Setup (Recommended)

#### On Windows:
1. Open Command Prompt or PowerShell
2. Navigate to the project folder
3. Run:
   ```bash
   setup.bat
   ```

#### On Mac/Linux:
1. Open Terminal
2. Navigate to the project folder
3. Run:
   ```bash
   chmod +x setup.sh
   ./setup.sh
   ```

The script will:
- ✅ Check Node.js installation
- ✅ Install pnpm (if not installed)
- ✅ Install all project dependencies
- ✅ Create `.env` file from template

### Option B: Manual Setup

1. **Install pnpm** (if not already installed):
   ```bash
   npm install -g pnpm
   ```

2. **Install dependencies**:
   ```bash
   pnpm install
   ```

3. **Create environment file**:
   ```bash
   # Windows
   copy .env.example .env
   
   # Mac/Linux
   cp .env.example .env
   ```

---

## 3. Running Locally

### Start Development Server

```bash
pnpm dev
```

This will:
- Start the Vite development server
- Open your default browser automatically
- Enable hot module replacement (HMR)
- Run at `http://localhost:5173`

### What You'll See

1. **Login Screen** - Use any phone number and password (demo mode)
2. **Dashboard** - Control panel with status cards
3. **History** - View completed jobs
4. **Settings** - Configure app preferences

### Development Features

- **Hot Reload** - Changes reflect instantly
- **Error Overlay** - Clear error messages
- **Fast Refresh** - Preserves component state
- **Mock ESP32** - Works without hardware

---

## 4. Building for Production

### Create Production Build

```bash
pnpm build
```

This will:
- Compile TypeScript to JavaScript
- Bundle all assets
- Minify and optimize code
- Generate output in `dist/` folder

### Test Production Build

```bash
pnpm preview
```

Preview the production build at `http://localhost:4173`

### Build Output

```
dist/
├── assets/
│   ├── index-[hash].js      # Main JavaScript bundle
│   ├── index-[hash].css     # Compiled styles
│   └── [images/fonts]       # Static assets
└── index.html               # Entry HTML file
```

---

## 5. Deployment

### Quick Deploy Options

#### Netlify (Easiest)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
pnpm build
netlify deploy --prod
```

#### Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

#### Manual Deployment

1. Build the project:
   ```bash
   pnpm build
   ```

2. Upload the `dist/` folder to your hosting provider

For detailed deployment instructions, see [DEPLOYMENT.md](./DEPLOYMENT.md)

---

## 6. Troubleshooting

### Common Issues and Solutions

#### Issue: "Command not found: pnpm"

**Solution:**
```bash
npm install -g pnpm
```

#### Issue: Port 5173 already in use

**Solution:**
```bash
# Use a different port
pnpm dev -- --port 3000
```

#### Issue: Module not found errors

**Solution:**
```bash
# Clear and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

#### Issue: Build fails

**Solution:**
```bash
# Clear cache
pnpm store prune

# Clean install
rm -rf node_modules dist pnpm-lock.yaml
pnpm install
pnpm build
```

#### Issue: Images not loading

**Solution:**
- Check that files are in the `public/` folder
- Verify import paths use `@/` alias
- Rebuild the project

#### Issue: Dark mode not persisting

**Solution:**
- Clear browser localStorage
- Check browser console for errors
- Ensure cookies/storage is enabled

### Getting Help

- **Documentation:** Check [README.md](./README.md)
- **Quick Start:** See [QUICKSTART.md](./QUICKSTART.md)
- **ESP32 Setup:** Review [ESP32_INTEGRATION.md](./ESP32_INTEGRATION.md)
- **Contributing:** Read [CONTRIBUTING.md](./CONTRIBUTING.md)
- **Issues:** Open a GitHub issue

---

## 🎯 Next Steps

Once you have the app running:

1. **Explore Features**
   - Test all dashboard controls
   - Create sample jobs
   - Try dark mode
   - Test on mobile device

2. **Customize**
   - Update logo and branding
   - Modify color scheme
   - Add new features
   - Integrate with real ESP32

3. **Deploy**
   - Choose hosting platform
   - Configure custom domain
   - Set up HTTPS
   - Enable analytics

4. **Integrate Hardware**
   - Configure ESP32
   - Update `esp32Service.ts`
   - Test real-time updates
   - Monitor performance

---

## 📁 Project Structure

```
mechagrinics-app/
├── src/
│   ├── app/
│   │   ├── components/           # React components
│   │   │   ├── ui/              # Reusable UI components
│   │   │   ├── Dashboard.tsx    # Main dashboard
│   │   │   ├── JobHistory.tsx   # Job history screen
│   │   │   ├── LoginScreen.tsx  # Login page
│   │   │   ├── Settings.tsx     # Settings page
│   │   │   └── StatusCard.tsx   # Status card component
│   │   ├── contexts/            # React contexts
│   │   │   └── AppContext.tsx   # App state management
│   │   ├── services/            # Business logic
│   │   │   └── esp32Service.ts  # ESP32 communication
│   │   └── App.tsx              # Root component
│   ├── styles/                  # CSS files
│   │   ├── fonts.css           # Font imports
│   │   ├── index.css           # Global styles
│   │   ├── tailwind.css        # Tailwind base
│   │   └── theme.css           # Theme variables
│   └── main.tsx                 # App entry point
├── public/                      # Static assets
│   └── vite.svg                # Favicon
├── index.html                   # HTML template
├── vite.config.ts              # Vite configuration
├── package.json                # Dependencies
├── tsconfig.json               # TypeScript config
├── .env.example                # Environment template
├── .gitignore                  # Git ignore rules
├── netlify.toml                # Netlify config
├── vercel.json                 # Vercel config
├── setup.sh                    # Linux/Mac setup script
├── setup.bat                   # Windows setup script
├── README.md                   # Main documentation
├── QUICKSTART.md              # Quick start guide
├── DEPLOYMENT.md              # Deployment guide
├── ESP32_INTEGRATION.md       # ESP32 setup guide
├── CONTRIBUTING.md            # Contribution guidelines
└── LICENSE                     # MIT License
```

---

## 🔧 Configuration Files

### package.json
Defines project dependencies and scripts.

### vite.config.ts
Vite build tool configuration with path aliases.

### tsconfig.json
TypeScript compiler options (auto-generated).

### .env
Environment variables (create from .env.example).

### netlify.toml / vercel.json
Deployment configurations for respective platforms.

---

## 📊 Performance Tips

1. **Development**
   - Use `pnpm dev` for fast hot reload
   - Keep browser DevTools open for debugging
   - Monitor console for errors

2. **Production**
   - Run `pnpm build` to test build process
   - Use `pnpm preview` to test production build
   - Check bundle size with build output

3. **Optimization**
   - Images: Use WebP format when possible
   - Code: Remove unused imports
   - Styles: Purge unused Tailwind classes (automatic)

---

## ✅ Verification Checklist

Before deploying, verify:

- [ ] App runs locally without errors
- [ ] All pages load correctly
- [ ] Login/logout works
- [ ] Dashboard controls function
- [ ] Job history saves
- [ ] Settings persist
- [ ] Dark mode toggles
- [ ] Mobile responsive
- [ ] Build completes successfully
- [ ] Preview build works

---

## 🚀 Ready to Deploy?

Follow the detailed deployment guide: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

**Questions?** Check our [README](./README.md) or open an issue on GitHub!
