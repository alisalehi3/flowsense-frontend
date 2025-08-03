# جریان ذهن (FlowSense) Frontend

<div align="center">
  <img src="https://img.shields.io/badge/React-19.1.0-blue?style=for-the-badge&logo=react" alt="React Version" />
  <img src="https://img.shields.io/badge/Vite-6.3.5-purple?style=for-the-badge&logo=vite" alt="Vite Version" />
  <img src="https://img.shields.io/badge/Tailwind-4.1.7-cyan?style=for-the-badge&logo=tailwindcss" alt="Tailwind Version" />
  <img src="https://img.shields.io/badge/i18n-Supported-green?style=for-the-badge" alt="i18n Support" />
</div>

## 🌟 Overview

جریان ذهن (FlowSense) is an advanced neural interface platform that provides real-time brain-computer interface capabilities. This frontend application offers a sophisticated dashboard for monitoring cognitive patterns, generating neural narratives, and visualizing brain activity data.

## ✨ Features

### 🧠 Core Functionality
- **Real-time Brain Monitoring**: Live EEG and fNIRS data visualization
- **Cognitive Pattern Analysis**: Advanced neural network pattern recognition
- **Narrative Generation**: AI-powered story creation based on cognitive states
- **Interactive Graphs**: Dynamic cognitive graph visualization
- **Session Management**: Comprehensive session tracking and analysis

### 🌍 Internationalization
- **Multi-language Support**: English and Persian (فارسی)
- **RTL Layout**: Full right-to-left support for Persian language
- **Dynamic Language Switching**: Seamless language transitions
- **Persian Font Integration**: Beautiful Vazirmatn font for Persian text

### 🎨 User Experience
- **Dark/Light Mode**: Toggle between themes
- **Responsive Design**: Optimized for all screen sizes
- **Smooth Animations**: Framer Motion powered transitions
- **Modern UI**: Built with Radix UI and Tailwind CSS

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/flowsense-frontend.git
   cd flowsense-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # UI components (Radix UI)
│   ├── Dashboard.jsx   # Main dashboard
│   ├── SessionMonitor.jsx # Real-time monitoring
│   ├── NarrativeViewer.jsx # Story generation
│   ├── CognitiveGraph.jsx # Neural visualization
│   └── LanguageSwitcher.jsx # Language selector
├── i18n/               # Internationalization
│   ├── index.js        # i18n configuration
│   └── locales/        # Translation files
│       ├── en.json     # English translations
│       └── fa.json     # Persian translations
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
├── assets/             # Static assets
├── App.jsx             # Main application component
└── main.jsx            # Application entry point
```

## 🌐 Language Support

### English (Default)
- Complete interface in English
- LTR (Left-to-Right) layout
- Standard system fonts

### Persian (فارسی)
- Full Persian translation
- RTL (Right-to-Left) layout
- Vazirmatn font family
- Proper number formatting

### Adding New Languages
1. Create new translation file in `src/i18n/locales/`
2. Add language to `LanguageSwitcher.jsx`
3. Update i18n configuration in `src/i18n/index.js`

## 🛠️ Technology Stack

- **Frontend Framework**: React 19.1.0
- **Build Tool**: Vite 6.3.5
- **Styling**: Tailwind CSS 4.1.7
- **UI Components**: Radix UI
- **Animations**: Framer Motion
- **Internationalization**: react-i18next
- **Routing**: React Router DOM
- **Charts**: Recharts
- **Icons**: Lucide React

## 📊 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint

# Package Management
npm install          # Install dependencies
npm update           # Update dependencies
```

## 🎯 Key Components

### Dashboard
- System status monitoring
- Real-time metrics display
- Performance indicators
- Quick navigation

### Session Monitor
- Live EEG data visualization
- fNIRS monitoring
- Cognitive metrics tracking
- Session history

### Narrative Viewer
- AI story generation
- Cognitive state integration
- Story customization options
- Export capabilities

### Cognitive Graph
- Neural network visualization
- Pattern analysis
- Interactive graphs
- Data exploration

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:8000
VITE_APP_NAME=جریان ذهن (FlowSense)
```

### i18n Configuration
Modify `src/i18n/index.js` to:
- Add new languages
- Change default language
- Configure language detection

## 🎨 Customization

### Themes
- Modify `tailwind.config.js` for color schemes
- Update CSS variables in `src/index.css`
- Customize component styles in `src/components/ui/`

### Styling
- Tailwind CSS classes for styling
- CSS modules for component-specific styles
- Global styles in `src/index.css`

## 📱 Responsive Design

The application is fully responsive with breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🔒 Security

- No sensitive data stored in frontend
- API calls through secure endpoints
- Environment variable protection
- XSS prevention through React

## 🧪 Testing

```bash
# Run tests (when implemented)
npm test

# Run tests in watch mode
npm test:watch

# Generate coverage report
npm test:coverage
```

## 📦 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Upload dist/ folder to Netlify
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow React best practices
- Use TypeScript for new components
- Write meaningful commit messages
- Update documentation for new features

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Radix UI** for accessible components
- **Tailwind CSS** for utility-first styling
- **Framer Motion** for smooth animations
- **Vazirmatn** for Persian typography
- **React i18next** for internationalization

## 📞 Support

For support and questions:
- Create an issue on GitHub
- Contact: your.email@example.com
- Documentation: [Wiki](https://github.com/yourusername/flowsense-frontend/wiki)

---

<div align="center">
  <p>Made with ❤️ for the cognitive computing community</p>
  <p>🌟 Star this repository if you find it helpful!</p>
</div> 