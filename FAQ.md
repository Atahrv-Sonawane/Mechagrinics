# Frequently Asked Questions (FAQ)

## General Questions

### What is MechAgrinics?

MechAgrinics is a web-based IoT agricultural control application designed to monitor and control automated sapling planting machines. It interfaces with ESP32 microcontrollers to provide real-time status updates and remote control capabilities.

### Do I need an ESP32 to use this app?

No! The app runs in **demo mode** by default, which simulates ESP32 responses. This allows you to test and develop without any hardware. You can connect a real ESP32 later when you're ready.

### Is this app free to use?

Yes! MechAgrinics is open-source and licensed under the MIT License, making it free for both personal and commercial use.

### What platforms does it support?

The app is a Progressive Web App (PWA) that works on:
- 💻 Desktop browsers (Chrome, Firefox, Safari, Edge)
- 📱 Mobile browsers (iOS Safari, Android Chrome)
- 🖥️ Tablets
- 🌐 Any device with a modern web browser

---

## Installation & Setup

### What do I need to install before running the app?

You only need:
1. **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
2. **Internet connection** - For installing dependencies

Everything else is installed automatically by the setup script.

### How long does setup take?

- **Automatic setup:** 2-5 minutes
- **Manual setup:** 3-7 minutes

Most of the time is spent downloading dependencies.

### I'm getting "command not found" errors. What should I do?

Make sure Node.js is properly installed:

```bash
# Check Node.js installation
node --version

# If not installed, download from nodejs.org
```

If you see "pnpm not found":
```bash
npm install -g pnpm
```

### Can I use npm or yarn instead of pnpm?

Yes! While we recommend pnpm for faster installs, you can use npm or yarn:

```bash
# Using npm
npm install
npm run dev

# Using yarn
yarn install
yarn dev
```

---

## Running the App

### How do I start the app?

```bash
pnpm dev
```

The app will automatically open at `http://localhost:5173`

### The app won't start. What should I do?

Try these steps:

1. **Clear and reinstall:**
   ```bash
   rm -rf node_modules pnpm-lock.yaml
   pnpm install
   ```

2. **Check if port is in use:**
   ```bash
   pnpm dev -- --port 3000
   ```

3. **Verify Node.js version:**
   ```bash
   node --version  # Should be v18 or higher
   ```

### How do I stop the app?

Press `Ctrl + C` in the terminal where the app is running.

### Can I access the app on my phone?

Yes! If your phone is on the same WiFi network:

1. Find your computer's IP address
2. On your phone's browser, go to `http://YOUR_IP:5173`

Example: `http://192.168.1.100:5173`

---

## Features & Usage

### How do I login?

In demo mode, use any phone number and password. The app uses mock authentication for testing.

For production, you'll need to implement real authentication (we suggest Supabase).

### What is demo mode?

Demo mode simulates ESP32 responses without requiring real hardware. It:
- Auto-increments sapling count when running
- Simulates battery drain
- Generates random (rare) faults
- Perfect for testing and development

### How do I disable demo mode?

Edit `/src/app/services/esp32Service.ts`:

```typescript
private mockMode = false;  // Change from true
```

Then rebuild the app.

### Where is job history stored?

Job history is stored in your browser's localStorage. This means:
- ✅ Data persists between sessions
- ✅ No backend required
- ⚠️ Data is device-specific
- ⚠️ Clearing browser data deletes history

For multi-device sync, consider using Supabase.

### How do I export job history?

Currently, job history is stored in localStorage. To export:

1. Open browser DevTools (F12)
2. Go to Console tab
3. Run:
   ```javascript
   localStorage.getItem('mechagrinics_jobHistory')
   ```
4. Copy the output

*We plan to add a built-in export feature in v2.0*

### Does dark mode persist?

Yes! Your dark mode preference is saved in localStorage and persists between sessions.

---

## ESP32 Integration

### What ESP32 boards are compatible?

Any ESP32 board that can:
- Act as a WiFi Access Point (SoftAP)
- Run a web server
- Handle HTTP requests

Popular options:
- ESP32-DevKitC
- ESP32-WROOM-32
- ESP32-S2/S3
- NodeMCU-32S

### What IP address should the ESP32 use?

The app expects the ESP32 at **192.168.4.1** (default SoftAP address).

To change this, edit `/src/app/services/esp32Service.ts`:

```typescript
const ESP32_BASE_URL = 'http://YOUR_IP_ADDRESS';
```

### What endpoints does the ESP32 need to implement?

See [ESP32_INTEGRATION.md](./ESP32_INTEGRATION.md) for complete API documentation.

Required endpoints:
- `GET /start?distance=<300|450|600>`
- `GET /pause`
- `GET /stop`
- `GET /emergency`
- `GET /status` - Returns JSON with connectivity, battery, saplings, fault

### Can I use WebSocket instead of HTTP polling?

Yes! The ESP32 service is designed to support WebSocket. See the ESP32_INTEGRATION.md file for WebSocket implementation examples.

### How often does the app poll the ESP32?

By default, every 1 second (1000ms). You can change this in:

```typescript
// In Dashboard.tsx
esp32Service.startPolling(updateStatus, 1000); // Change 1000 to your desired interval
```

---

## Customization

### How do I change the primary color?

Edit `/src/styles/theme.css`:

```css
:root {
  --primary: #5CB85C;  /* Change this to your color */
}

.dark {
  --primary: #5CB85C;  /* And this for dark mode */
}
```

### How do I add a new language?

1. Edit `/src/app/components/Settings.tsx`
2. Add your language to the `<Select>`:

```tsx
<SelectItem value="Spanish">Español (Spanish)</SelectItem>
```

3. Implement translation strings (consider using i18next)

### Can I change the logo?

Yes! Replace the logo import in `/src/app/components/LoginScreen.tsx`:

```typescript
import logoImage from 'your-logo-path.png';
```

### How do I add new status cards?

Edit `/src/app/components/Dashboard.tsx`:

```tsx
<StatusCard
  icon={YourIcon}
  title="Your Metric"
  value={yourValue}
  status="normal"
/>
```

---

## Building & Deployment

### How do I build for production?

```bash
pnpm build
```

The optimized output will be in the `dist/` folder.

### How big is the production build?

Typical build size:
- **JavaScript:** ~500-700 KB (compressed)
- **CSS:** ~50-100 KB (compressed)
- **Assets:** Depends on images used

### What's the difference between `dev` and `build`?

- **`pnpm dev`** - Development server with hot reload, debugging tools
- **`pnpm build`** - Production-ready, optimized, minified bundle

### Which hosting platform should I use?

Recommended platforms (in order):
1. **Netlify** - Easiest, great free tier
2. **Vercel** - Fast, excellent DX
3. **GitHub Pages** - Free, simple
4. **Firebase** - Google infrastructure
5. **AWS S3 + CloudFront** - Full control

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed guides.

### Do I need a custom domain?

No, but it's recommended for production. Most platforms provide free subdomains:
- Netlify: `your-app.netlify.app`
- Vercel: `your-app.vercel.app`
- GitHub Pages: `username.github.io/repo-name`

### How do I set up HTTPS?

All recommended hosting platforms provide **free HTTPS automatically**:
- Netlify: Automatic Let's Encrypt
- Vercel: Automatic SSL
- Firebase: Automatic SSL
- GitHub Pages: Automatic SSL

---

## Performance & Optimization

### The app feels slow. How can I improve performance?

1. **Build for production:**
   ```bash
   pnpm build
   pnpm preview
   ```

2. **Check network tab** - Look for slow resources
3. **Reduce polling interval** if ESP32 connection is slow
4. **Clear browser cache**
5. **Update dependencies**

### How can I reduce the bundle size?

The build process automatically:
- Tree-shakes unused code
- Minifies JavaScript and CSS
- Compresses assets
- Purges unused Tailwind classes

For further optimization:
- Remove unused dependencies
- Lazy load components
- Optimize images

### Is the app PWA-ready?

Not yet, but you can add PWA support easily:

```bash
pnpm add -D vite-plugin-pwa
```

See [DEPLOYMENT.md](./DEPLOYMENT.md#progressive-web-app-pwa) for instructions.

---

## Troubleshooting

### The login doesn't work

In demo mode, **any** credentials work. If login still fails:
1. Check browser console for errors
2. Clear localStorage
3. Refresh the page

### Job history disappeared

Job history is stored in localStorage. It may be cleared if:
- Browser cache was cleared
- Incognito/private mode was used
- Different browser/device was used

Consider implementing Supabase for persistent storage.

### Dark mode isn't working

Try:
1. Check if localStorage is enabled
2. Clear browser cache
3. Check browser console for errors

### Images aren't loading

Make sure:
1. Images are in the `public/` folder or imported correctly
2. Paths use the `@/` alias for src files
3. Build was successful

### ESP32 won't connect

Check:
1. ESP32 WiFi is active
2. Your device is connected to ESP32's network
3. IP address is correct (192.168.4.1)
4. ESP32 firmware is running
5. CORS is enabled on ESP32

---

## Development

### Can I contribute to this project?

Yes! We welcome contributions. Please read [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

### What's the tech stack?

- **Frontend:** React 18 + TypeScript
- **Styling:** Tailwind CSS 4
- **Build Tool:** Vite 6
- **UI Library:** Radix UI
- **Icons:** Lucide React
- **Notifications:** Sonner

### How do I add a new feature?

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

See [CONTRIBUTING.md](./CONTRIBUTING.md) for details.

### Can I use this commercially?

Yes! The MIT License allows commercial use. You can:
- ✅ Use for commercial projects
- ✅ Modify the code
- ✅ Distribute your modifications
- ✅ Sublicense

Just keep the copyright notice.

---

## Security & Privacy

### Is my data secure?

In demo mode:
- Data is stored locally (localStorage)
- No data leaves your device
- No analytics or tracking

For production:
- Implement proper authentication
- Use HTTPS
- Consider end-to-end encryption
- Don't store PII without proper security

### Should I use this for production?

The demo app is great for:
- ✅ Prototyping
- ✅ Testing
- ✅ Learning
- ✅ Development

For production, you should:
- ⚠️ Implement real authentication
- ⚠️ Use a proper database (Supabase, Firebase)
- ⚠️ Add error tracking
- ⚠️ Implement proper security measures
- ⚠️ Add rate limiting

### Does the app collect any data?

No. The app doesn't include any analytics or tracking by default.

---

## Support

### Where can I get help?

1. **Documentation** - Check README.md and other docs
2. **GitHub Issues** - Search existing issues
3. **GitHub Discussions** - Ask questions
4. **Email** - Contact maintainers

### How do I report a bug?

1. Go to GitHub Issues
2. Click "New Issue"
3. Describe the bug:
   - What happened
   - What you expected
   - Steps to reproduce
   - Screenshots (if applicable)
   - Environment details

### How do I request a feature?

1. Go to GitHub Issues
2. Check if it already exists
3. Create new issue with "Feature Request" label
4. Describe:
   - What you want
   - Why it's useful
   - How it should work

---

## Miscellaneous

### Can I rename the project?

Yes! Update:
1. `package.json` - Change "name" field
2. `index.html` - Update title
3. Documentation files
4. Header/branding in components

### What's the minimum browser support?

Modern browsers that support:
- ES6/ES2015+
- CSS Grid
- Flexbox
- LocalStorage
- Fetch API

Recommended:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Is there a mobile app?

Not yet, but the web app is mobile-optimized. You can:
- Add to home screen (works like an app)
- Use in mobile browser
- Consider building a React Native version

### Can I integrate with other IoT devices?

Yes! The architecture is flexible. You can:
- Add new services in `/src/app/services/`
- Support multiple device types
- Implement different protocols (MQTT, CoAP, etc.)

---

## Still Have Questions?

- 📖 Check [README.md](./README.md)
- 🚀 See [QUICKSTART.md](./QUICKSTART.md)
- 📋 Review [SETUP_INSTRUCTIONS.md](./SETUP_INSTRUCTIONS.md)
- 🔌 Read [ESP32_INTEGRATION.md](./ESP32_INTEGRATION.md)
- 💬 Open a GitHub Discussion
- 🐛 Report an Issue

---

**Happy farming! 🌱**
