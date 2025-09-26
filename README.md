# DreamScope - Predict Your Vivid Dreams

Take a look at Live Website : https://dream-scope-predict-your-vivid-drea.vercel.app/

DreamScope is a modern web application that helps users track their daily habits and predict vivid dreams using AI-powered insights. By analyzing patterns in sleep, diet, exercise, and lifestyle factors, DreamScope provides personalized predictions and helps users unlock the mysteries of their subconscious mind.

## 🌟 Features

### 🏃 Habit Tracking
- Track essential habits that influence dream quality:
  - Sleep duration and quality
  - Dietary patterns
  - Exercise routines
  - Stress levels and relaxation activities
  - Caffeine and alcohol consumption

### 🔮 Dream Prediction
- AI-powered algorithms analyze your habit data
- Predict the probability of experiencing vivid dreams
- Receive personalized recommendations to enhance dream recall
- Track prediction accuracy over time

### 📖 Dream Journal
- Record detailed dream entries with timestamps
- Categorize dreams by themes, emotions, and vividness
- Search and filter through dream history
- Analyze patterns in dream content and frequency

### 📊 Dashboard
- Comprehensive overview of your habit tracking progress
- Visual charts and analytics for dream patterns
- Progress tracking and goal setting
- Export data for personal analysis

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and concurrent features
- **TypeScript** - Type-safe JavaScript for better development experience
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - Beautiful and accessible UI components built on Radix UI
- **React Router** - Client-side routing for single-page application
- **TanStack Query** - Powerful data synchronization for React
- **Recharts** - Composable charting library built on React components
- **Lucide React** - Beautiful & consistent icon toolkit

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing tool
- **Autoprefixer** - CSS vendor prefixing
- **TypeScript ESLint** - TypeScript-specific linting rules

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vivid-habit-spark-main
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5173` to view the application.

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
vivid-habit-spark-main/
├── public/
│   ├── favicon.ico
│   ├── placeholder.svg
│   └── robots.txt
├── src/
│   ├── assets/
│   │   └── hero-cosmic.jpg
│   ├── components/
│   │   ├── ui/           # shadcn/ui components
│   │   ├── HeroSection.tsx
│   │   ├── Navigation.tsx
│   │   └── ThemeToggle.tsx
│   ├── hooks/
│   │   ├── use-mobile.tsx
│   │   └── use-toast.ts
│   ├── lib/
│   │   └── utils.ts
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── DreamJournal.tsx
│   │   ├── DreamPrediction.tsx
│   │   ├── HabitTracker.tsx
│   │   ├── Index.tsx
│   │   └── NotFound.tsx
│   ├── App.tsx
│   ├── index.css
│   ├── main.tsx
│   └── vite-env.d.ts
├── .gitignore
├── bun.lockb
├── components.json
├── eslint.config.js
├── index.html
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md
```

## 🎨 UI/UX Design

DreamScope features a modern, cosmic-themed design with:
- Dark/light theme support
- Responsive design for all devices
- Smooth animations and transitions
- Accessible components following WCAG guidelines
- Gradient backgrounds and ethereal visual effects

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:dev` - Build for development
- `npm run lint` - Run ESLint
- `npm run preview` - Preview production build locally

## 🤝 Contributing

We welcome contributions to DreamScope! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow TypeScript best practices
- Use meaningful commit messages
- Ensure all tests pass before submitting PR
- Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [shadcn/ui](https://ui.shadcn.com/) for beautiful UI components
- Icons provided by [Lucide](https://lucide.dev/)
- Charts powered by [Recharts](https://recharts.org/)

## 📞 Support

If you have any questions or need help, please open an issue on GitHub or contact the development team.

---

**DreamScope** - Unlock the power of your dreams through data-driven insights.

