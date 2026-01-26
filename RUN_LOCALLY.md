# 🚀 RUN_LOCALLY.md - Complete Local Setup Guide

## Prerequisites Check

Before starting, verify you have these installed:

```bash
# Check Node.js (should be v18 or higher)
node --version

# Check npm (comes with Node.js)
npm --version
```

If Node.js is not installed:
- Download from: https://nodejs.org/
- Install the LTS (Long Term Support) version
- Restart your terminal after installation

---

## Method 1: Automatic Setup (Recommended)

### For Windows Users:

1. **Open Command Prompt or PowerShell**
   - Press `Win + R`
   - Type `cmd` and press Enter

2. **Navigate to project folder**
   ```cmd
   cd path\to\mechagrinics-app
   ```

3. **Run setup script**
   ```cmd
   setup.bat
   ```

4. **Start the app**
   ```cmd
   pnpm dev
   ```

### For Mac/Linux Users:

1. **Open Terminal**
   - Press `Cmd + Space` (Mac) and type "Terminal"
   - Or use your system's terminal application

2. **Navigate to project folder**
   ```bash
   cd /path/to/mechagrinics-app
   ```

3. **Make setup script executable**
   ```bash
   chmod +x setup.sh
   ```

4. **Run setup script**
   ```bash
   ./setup.sh
   ```

5. **Start the app**
   ```bash
   pnpm dev
   ```

---

## Method 2: Manual Setup

### Step 1: Install pnpm (if not installed)

```bash
npm install -g pnpm
```

### Step 2: Install project dependencies

```bash
pnpm install
```

This will download all required packages. It may take 2-5 minutes depending on your internet connection.

### Step 3: Create environment file

**Windows:**
```cmd
copy .env.example .env
```

**Mac/Linux:**
```bash
cp .env.example .env
```

### Step 4: Start development server

```bash
pnpm dev
```

---

## Method 3: Using npm or yarn

If you prefer npm or yarn over pnpm:

### Using npm:
```bash
npm install
npm run dev
```

### Using yarn:
```bash
yarn install
yarn dev
```

---

## What Happens When You Run `pnpm dev`?

1. **Vite starts** - Fast development server
2. **Browser opens automatically** - Usually at `http://localhost:5173`
3. **Hot reload enabled** - Changes reflect instantly
4. **Ready to develop** - Start coding!

### You should see:

```
  VITE v6.x.x  ready in xxx ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
  ➜  press h + enter to show help
```

---

## Accessing the App

### On Your Computer

Open your browser and go to:
```
http://localhost:5173
```

### On Your Mobile Device (same WiFi network)

1. **Find your computer's IP address**

   **Windows:**
   ```cmd
   ipconfig
   ```
   Look for "IPv4 Address" (e.g., 192.168.1.100)

   **Mac:**
   ```bash
   ifconfig | grep "inet "
   ```

   **Linux:**
   ```bash
   ip addr show
   ```

2. **On your phone's browser, go to:**
   ```
   http://YOUR_IP_ADDRESS:5173
   ```
   Example: `http://192.168.1.100:5173`

---

## Using the App (Demo Mode)

### 1. Login
- **Phone Number:** Enter any number (e.g., 1234567890)
- **Password:** Enter any password (e.g., password123)
- Or click "Sign in with Google"

### 2. Dashboard
- View 4 status cards (Connectivity, Battery, Saplings, Fault)
- Select plant distance (300mm, 450mm, 600mm)
- Click **Start** to begin operation
- Watch sapling count increase
- Click **Pause** to pause
- Click **Stop** to complete job
- **Emergency Stop** for immediate halt

### 3. History
- View all completed jobs
- See saplings planted
- Check job duration
- Review date and time

### 4. Settings
- Toggle **Dark Mode**
- Change **Language**
- View ESP32 connection info
- **Logout** when done

---

## Stopping the App

To stop the development server:

1. Go to the terminal where `pnpm dev` is running
2. Press `Ctrl + C`
3. Confirm if prompted

---

## Restarting the App

Simply run:
```bash
pnpm dev
```

---

## Common Issues & Solutions

### Issue 1: "Command not found: pnpm"

**Solution:**
```bash
npm install -g pnpm
```

Then try again.

---

### Issue 2: "Port 5173 is already in use"

**Solution A:** Kill the process using port 5173

**Windows:**
```cmd
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -ti:5173 | xargs kill -9
```

**Solution B:** Use a different port
```bash
pnpm dev -- --port 3000
```

---

### Issue 3: "Cannot find module" errors

**Solution:** Clean install
```bash
# Remove existing installations
rm -rf node_modules pnpm-lock.yaml

# Reinstall
pnpm install
```

---

### Issue 4: "Permission denied" (Mac/Linux)

**Solution:** Make script executable
```bash
chmod +x setup.sh
```

---

### Issue 5: Browser doesn't open automatically

**Solution:** Manually open browser and go to:
```
http://localhost:5173
```

---

### Issue 6: App is blank/white screen

**Solutions:**
1. Check browser console (F12) for errors
2. Clear browser cache (Ctrl+Shift+Delete)
3. Try incognito/private mode
4. Restart the dev server

---

### Issue 7: "npm ERR! peer dependencies"

**Solution:** Use the `--legacy-peer-deps` flag
```bash
npm install --legacy-peer-deps
npm run dev
```

---

## Building for Production

### Build the app:
```bash
pnpm build
```

Output will be in the `dist/` folder.

### Preview production build:
```bash
pnpm preview
```

This runs the production build locally at `http://localhost:4173`

---

## Environment Configuration

The `.env` file contains configuration variables:

```env
# ESP32 Configuration
VITE_ESP32_IP=192.168.4.1
VITE_ESP32_PORT=80

# App Configuration
VITE_APP_NAME=MechAgrinics
VITE_APP_VERSION=1.0.0

# Mock Mode (true for demo, false for real ESP32)
VITE_MOCK_MODE=true

# Polling Interval (milliseconds)
VITE_POLLING_INTERVAL=1000
```

**Note:** After changing `.env`, restart the dev server.

---

## Project Structure Overview

```
mechagrinics-app/
├── src/
│   ├── app/
│   │   ├── components/      # UI components
│   │   ├── contexts/        # State management
│   │   ├── services/        # Business logic
│   │   └── App.tsx          # Root component
│   ├── styles/              # CSS files
│   └── main.tsx             # Entry point
├── public/                  # Static assets
├── index.html              # HTML template
└── package.json            # Dependencies
```

---

## Useful Commands

```bash
# Development
pnpm dev              # Start dev server
pnpm build            # Build for production
pnpm preview          # Preview production build

# Package Management
pnpm install          # Install dependencies
pnpm add <package>    # Add new package
pnpm remove <package> # Remove package
pnpm update           # Update all packages

# Cleanup
pnpm store prune      # Clean pnpm store
rm -rf node_modules   # Remove node_modules
rm pnpm-lock.yaml     # Remove lock file
```

---

## VS Code Setup (Recommended)

### Recommended Extensions:

1. **ESLint** - Code linting
2. **Prettier** - Code formatting
3. **Tailwind CSS IntelliSense** - Tailwind autocomplete
4. **ES7+ React/Redux Snippets** - React shortcuts
5. **TypeScript Vue Plugin (Volar)** - TypeScript support

### Open project in VS Code:

```bash
code .
```

---

## Performance Tips

### Development
- Keep browser DevTools closed when not debugging
- Close unused apps to free memory
- Use Chrome or Edge for best performance

### Production Build
- Always test with `pnpm preview` before deploying
- Check bundle size in build output
- Use production build for testing real performance

---

## Next Steps After Running Locally

1. ✅ **Explore all features** - Test dashboard, history, settings
2. ✅ **Test on mobile** - Use your phone on same WiFi
3. ✅ **Try dark mode** - Toggle in settings
4. ✅ **Create sample jobs** - Test job history
5. ✅ **Read documentation** - Check README.md
6. ✅ **Customize** - Change colors, add features
7. ✅ **Deploy** - Follow DEPLOYMENT.md when ready

---

## Getting Help

### Documentation
- **Quick Start:** [QUICKSTART.md](./QUICKSTART.md)
- **Full Setup:** [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md)
- **Main Docs:** [README.md](./README.md)
- **FAQ:** [FAQ.md](./FAQ.md)

### Support
- 📖 Check docs first
- 🔍 Search GitHub issues
- 💬 Open new issue
- 📧 Contact maintainers

---

## Success Checklist

- [ ] Node.js installed (v18+)
- [ ] pnpm installed
- [ ] Dependencies installed successfully
- [ ] .env file created
- [ ] Dev server starts without errors
- [ ] App opens in browser
- [ ] Login works
- [ ] Dashboard displays correctly
- [ ] Mobile access works (optional)

---

## 🎉 You're Running Locally!

If you can see the MechAgrinics login screen at `http://localhost:5173`, **congratulations!** Your local development environment is set up correctly.

### Now What?

- 🎨 **Customize** - Change colors, logos, text
- 🔧 **Develop** - Add features, fix bugs
- 🧪 **Test** - Try different scenarios
- 🚀 **Deploy** - When ready, follow DEPLOYMENT.md

---

## Quick Reference Card

```bash
# Start developing
pnpm dev

# Stop server
Ctrl + C

# Build for production
pnpm build

# Preview production
pnpm preview

# Clean install
rm -rf node_modules && pnpm install

# Access on mobile
http://YOUR_IP:5173
```

---

**Happy Developing! 🌱**

*Having trouble? Check [FAQ.md](./FAQ.md) or [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md)*
