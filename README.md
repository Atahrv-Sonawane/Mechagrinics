# MechAgrinics - IoT Agricultural Control App

A modern web application for controlling IoT-based agricultural machinery, specifically designed for automated sapling planting systems using ESP32 microcontrollers.

![MechAgrinics](./preview.png)

## 🌱 Features

- **User Authentication** - Secure login with mobile number/password and Google Sign-in
- **Real-time Monitoring** - Live status updates for connectivity, battery, planted saplings, and fault detection
- **Machine Control** - Start, Pause, Stop, and Emergency Stop controls
- **Plant Distance Configuration** - Select between 300mm, 450mm, or 600mm spacing
- **Job History** - Track all completed planting jobs with detailed statistics
- **Dark Mode** - Toggle between light and dark themes
- **Multi-language Support** - Support for English, Hindi, Marathi, Tamil, Telugu, and Kannada
- **Mobile-First Design** - Optimized for mobile devices with responsive layout
- **ESP32 Integration** - HTTP-based communication with ESP32 SoftAP/Server

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **pnpm** (v8 or higher) - or npm/yarn
- **ESP32 Device** (optional - app runs in demo mode without it)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mechagrinics-app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   # or
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   pnpm dev
   # or
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📱 Usage

### Demo Mode

The app runs in **demo mode** by default, which simulates ESP32 responses without requiring actual hardware:

- Auto-increments sapling count when machine is running
- Simulates battery drain
- Simulates random fault conditions
- Perfect for testing and development

### Login

Use any phone number and password to log in (mock authentication in demo mode).

Or click "Sign in with Google" for instant access.

### Dashboard Controls

1. **Select Plant Distance** - Choose 300mm, 450mm, or 600mm spacing
2. **Start** - Begin planting operation
3. **Pause** - Temporarily halt the machine
4. **Stop** - Complete the job and save to history
5. **Emergency Stop** - Immediate halt (does not save job)

### Connecting to Real ESP32

To connect to a physical ESP32 device:

1. Open `/src/app/services/esp32Service.ts`
2. Change `private mockMode = true;` to `private mockMode = false;`
3. Connect your device to the ESP32's WiFi network (SoftAP)
4. Ensure ESP32 is configured at IP: `192.168.4.1`

See [ESP32_INTEGRATION.md](./ESP32_INTEGRATION.md) for detailed ESP32 setup instructions.

## 🏗️ Build for Production

```bash
pnpm build
# or
npm run build
# or
yarn build
```

This creates an optimized production build in the `dist/` folder.

### Preview Production Build

```bash
pnpm preview
# or
npm run preview
# or
yarn preview
```

## 🌐 Deployment

### Netlify

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```

2. Build and deploy:
   ```bash
   pnpm build
   netlify deploy --prod
   ```

### Vercel

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Other Platforms

The build output in `dist/` can be deployed to any static hosting service:

- **GitHub Pages**
- **Firebase Hosting**
- **AWS S3 + CloudFront**
- **DigitalOcean App Platform**
- **Cloudflare Pages**

## 📂 Project Structure

```
mechagrinics-app/
├── src/
│   ├── app/
│   │   ├── components/        # React components
│   │   │   ├── ui/           # Reusable UI components
│   │   │   ├── Dashboard.tsx
│   │   │   ├── JobHistory.tsx
│   │   │   ├── LoginScreen.tsx
│   │   │   ├── Settings.tsx
│   │   │   └── StatusCard.tsx
│   │   ├── contexts/         # React contexts
│   │   │   └── AppContext.tsx
│   │   ├── services/         # Services and utilities
│   │   │   └── esp32Service.ts
│   │   └── App.tsx           # Main app component
│   ├── styles/               # CSS styles
│   │   ├── fonts.css
│   │   ├── index.css
│   │   ├── tailwind.css
│   │   └── theme.css
│   └── main.tsx              # App entry point
├── index.html                # HTML template
├── vite.config.ts           # Vite configuration
├── package.json             # Dependencies
└── README.md                # This file
```

## 🎨 Customization

### Colors

Edit `/src/styles/theme.css` to customize the color scheme:

- Primary color: `#5CB85C` (Agricultural Green)
- Background (Light): `#FFFFFF`
- Background (Dark): `#121212`

### Logo

Replace the logo in the login screen by updating the import in `/src/app/components/LoginScreen.tsx`.

## 🔧 Technology Stack

- **React 18.3** - UI framework
- **TypeScript** - Type-safe development
- **Vite 6** - Build tool and dev server
- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Icon library
- **Sonner** - Toast notifications
- **Motion** - Animation library

## 🔒 Security Notes

- **Demo Mode**: Mock authentication is used by default - not suitable for production
- **ESP32 Communication**: Uses HTTP - consider HTTPS for production
- **Data Storage**: Uses localStorage - consider backend database for production
- **PII Warning**: This demo app is not designed for collecting or securing sensitive personal data

## 📚 Additional Documentation

- [ESP32 Integration Guide](./ESP32_INTEGRATION.md) - Detailed ESP32 setup and API documentation

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For issues and questions:
- Check the [ESP32 Integration Guide](./ESP32_INTEGRATION.md)
- Review the troubleshooting section
- Open an issue on GitHub

## 🙏 Acknowledgments

- Built with Figma Make
- Icons by Lucide
- UI components by Radix UI
- Styling by Tailwind CSS

---

**MechAgrinics** - Mechanizing Agriculture 🌾
