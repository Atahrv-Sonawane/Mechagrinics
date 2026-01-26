# Quick Start Guide - MechAgrinics

**Get up and running in 5 minutes!** ⚡

## 📋 What You Need

- A computer with Windows, Mac, or Linux
- Internet connection
- That's it!

## 🚀 Step-by-Step Setup

### Step 1: Install Node.js

1. Go to [nodejs.org](https://nodejs.org/)
2. Download the **LTS version** (recommended)
3. Run the installer
4. Follow the installation wizard (keep default settings)

To verify installation, open a terminal/command prompt and type:
```bash
node --version
```
You should see something like `v18.x.x` or higher.

### Step 2: Download the Project

**Option A: Using Git (Recommended)**
```bash
git clone <repository-url>
cd mechagrinics-app
```

**Option B: Download ZIP**
1. Click the green "Code" button on GitHub
2. Select "Download ZIP"
3. Extract the ZIP file
4. Open the extracted folder in your terminal/command prompt

### Step 3: Run Setup Script

**On Windows:**
```bash
setup.bat
```

**On Mac/Linux:**
```bash
chmod +x setup.sh
./setup.sh
```

This will:
- Check if Node.js is installed
- Install pnpm (package manager)
- Install all dependencies
- Create configuration files

### Step 4: Start the App

```bash
pnpm dev
```

The app will open automatically at: `http://localhost:5173`

## 🎉 You're Done!

The app is now running on your computer!

### What to Try:

1. **Login** with any phone number and password (demo mode)
2. **Explore Dashboard** - See status cards and controls
3. **Start Machine** - Select plant distance and click Start
4. **View History** - Check the History tab for completed jobs
5. **Toggle Dark Mode** - Go to Settings and switch themes

## 🛑 Stopping the App

Press `Ctrl + C` in the terminal where the app is running.

## 🔄 Restarting the App

Just run:
```bash
pnpm dev
```

## 📱 Testing on Mobile

1. Find your computer's IP address:
   - **Windows:** `ipconfig` → Look for "IPv4 Address"
   - **Mac:** `ifconfig` → Look for "inet"
   - **Linux:** `ip addr` → Look for "inet"

2. Make sure your phone is on the same WiFi network

3. On your phone's browser, go to:
   ```
   http://YOUR_IP_ADDRESS:5173
   ```
   Example: `http://192.168.1.100:5173`

## 🐛 Common Issues

### "Command not found: pnpm"

**Fix:** Install pnpm manually:
```bash
npm install -g pnpm
```

### "Port 5173 already in use"

**Fix:** Stop other apps using that port or use a different port:
```bash
pnpm dev -- --port 3000
```

### "Permission denied" (Mac/Linux)

**Fix:** Add execute permission:
```bash
chmod +x setup.sh
```

### Build errors

**Fix:** Clear everything and reinstall:
```bash
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

## 📂 Project Structure (Simplified)

```
mechagrinics-app/
├── src/                    # Source code
│   ├── app/
│   │   ├── components/    # UI components
│   │   ├── contexts/      # State management
│   │   └── services/      # ESP32 communication
│   └── styles/            # CSS styles
├── public/                # Static files
├── index.html            # Main HTML file
└── package.json          # Dependencies
```

## 🎯 Next Steps

- Read [README.md](./README.md) for detailed features
- Check [ESP32_INTEGRATION.md](./ESP32_INTEGRATION.md) to connect real hardware
- Review [DEPLOYMENT.md](./DEPLOYMENT.md) when ready to deploy

## 📞 Need Help?

- **Documentation:** Check README.md
- **Issues:** Open a GitHub issue
- **ESP32 Setup:** See ESP32_INTEGRATION.md

## 💡 Tips

1. **Use Demo Mode** - The app works without real hardware
2. **Dark Mode** - Try it out! (Settings → Dark Mode toggle)
3. **Mobile First** - The app is designed for mobile devices
4. **Job History** - All jobs are saved in your browser

## 🚀 Deploy Your App

When ready to share your app online:

1. Build the app:
   ```bash
   pnpm build
   ```

2. Choose a platform:
   - **Netlify** (easiest): `netlify deploy --prod`
   - **Vercel**: `vercel`
   - **GitHub Pages**: See DEPLOYMENT.md

Full deployment instructions: [DEPLOYMENT.md](./DEPLOYMENT.md)

---

**Happy coding! 🌱**

Having trouble? Check the [full README](./README.md) or open an issue on GitHub.
