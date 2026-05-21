# Campus Event Management System - Frontend

A modern, responsive React.js frontend structure with a Dark Neon Purple-Blue theme and Glassmorphism design.

## 🚀 Features
- **React.js + Vite**: Ultra-fast development and building.
- **Tailwind CSS**: Utility-first styling with custom neon theme configuration.
- **Glassmorphism UI**: Beautiful frosted glass effects using Backdrop Blur.
- **Neon Dark Theme**: Vibrant purple-blue colors with glowing accents.
- **Framer Motion**: Smooth animations and transitions.
- **Lucide React**: Clean and professional iconography.
- **Responsive Design**: Fully mobile-friendly layout.
- **Lucide React**: Modern icons.
- **Recharts**: Data visualization for dashboards.

## 📁 project Structure
```text
src/
├── assets/         # Images, Icons, Videos
├── components/     # Reusable UI components (Navbar, Modal, etc.)
├── context/        # Global state (AuthContext)
├── hooks/          # Custom react hooks (useAuth)
├── layouts/        # Page wrappers (Main, Dashboard)
├── pages/          # Full page components
├── routes/         # Routing logic
├── services/       # API interaction layer
├── styles/         # Global CSS and Tailwind directives
└── utils/          # Helper functions
```

## 🛠️ Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Build for Production**:
   ```bash
   npm run build
   ```

## 🎨 Theme Config
The theme is defined in `tailwind.config.js` and `src/styles/global.css`. 
Key utility classes:
- `.glass-card`: Applies frosted glass effect.
- `.neon-text`: Applies glowing text shadow.
- `.btn-primary`: Styled neon purple button.
- `.btn-glass`: Transparent glass-style button.
