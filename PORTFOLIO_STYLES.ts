/**
 * PORTFOLIO WEBSITE - Tailwind CSS + Global Styles
 * Place these in your globals.css or tailwind.config.ts
 */

// ============================================================
// TAILWIND CONFIG (tailwind.config.ts)
// ============================================================

import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0B0F1A',
        'card-bg': 'rgba(20, 25, 45, 0.6)',
        'glow-purple': '#7C3AED',
        'glow-cyan': '#06B6D4',
        'glow-pink': '#EC4899',
      },
      backgroundImage: {
        'gradient-main': 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 50%, #EC4899 100%)',
        'gradient-hover': 'linear-gradient(135deg, #A78BFA 0%, #22D3EE 50%, #F472B6 100%)',
      },
      boxShadow: {
        'glow-sm': '0 0 10px rgba(124, 58, 237, 0.3)',
        'glow-md': '0 0 20px rgba(124, 58, 237, 0.5)',
        'glow-lg': '0 0 40px rgba(124, 58, 237, 0.8)',
        'glow-cyan': '0 0 30px rgba(6, 182, 212, 0.6)',
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'glow-pulse': 'glow-pulse 2s infinite',
        'scroll-arrow': 'scroll-arrow 2s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(20px)' },
        },
        'glow-pulse': {
          '0%, 100%': { boxShadow: '0 0 10px rgba(124, 58, 237, 0.3)' },
          '50%': { boxShadow: '0 0 30px rgba(124, 58, 237, 0.8)' },
        },
        'scroll-arrow': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(10px)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;

// ============================================================
// GLOBAL CSS (globals.css or styles/globals.css)
// ============================================================

@import 'tailwindcss/base';
@import 'tailwindcss/components';
@import 'tailwindcss/utilities';

/* Global Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: rgba(124, 58, 237, 0.5) transparent;
}

body {
  background-color: #0b0f1a;
  color: #e5e7eb;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  font-feature-settings: 'kern' 1;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Scrollbar Styling */
::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  background: transparent;
}

::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #7c3aed, #06b6d4);
  border-radius: 10px;
  background-clip: content-box;
  border: 2px solid transparent;
}

::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #a78bfa, #22d3ee);
  background-clip: content-box;
  border: 2px solid transparent;
}

/* Selection Color */
::selection {
  background-color: rgba(124, 58, 237, 0.3);
  color: #e5e7eb;
}

/* Links */
a {
  color: #06b6d4;
  text-decoration: none;
  transition: all 0.3s ease;
}

a:hover {
  color: #22d3ee;
  text-shadow: 0 0 10px rgba(6, 182, 212, 0.8);
}

/* Form Elements */
input,
textarea,
select {
  font-family: inherit;
  font-size: 1rem;
}

input:focus,
textarea:focus,
select:focus {
  outline: none;
}

/* Utility Classes */
.glass-effect {
  background: rgba(20, 25, 45, 0.6);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border: 1px solid rgba(124, 58, 237, 0.2);
}

.glass-effect-stronger {
  background: rgba(20, 25, 45, 0.8);
  backdrop-filter: blur(30px);
  -webkit-backdrop-filter: blur(30px);
  border: 1px solid rgba(124, 58, 237, 0.3);
}

.glow-border {
  border: 2px solid;
  border-image: linear-gradient(135deg, #7c3aed, #06b6d4, #ec4899) 1;
  position: relative;
}

.neon-text {
  color: #e5e7eb;
  text-shadow: 0 0 10px rgba(124, 58, 237, 0.5),
    0 0 20px rgba(6, 182, 212, 0.3);
}

.gradient-text {
  background: linear-gradient(135deg, #a78bfa, #22d3ee, #f472b6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.hover-glow {
  transition: all 0.3s ease;
}

.hover-glow:hover {
  box-shadow: 0 0 30px rgba(124, 58, 237, 0.6),
    0 0 60px rgba(6, 182, 212, 0.3);
  transform: translateY(-5px);
}

/* Animations */
@keyframes gradient-shift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

.animate-gradient {
  background-size: 200% 200%;
  animation: gradient-shift 8s ease infinite;
}

@keyframes float-up {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-float-up {
  animation: float-up 0.6s ease-out forwards;
}

@keyframes text-glow {
  0%, 100% {
    text-shadow: 0 0 10px rgba(124, 58, 237, 0.5);
  }
  50% {
    text-shadow: 0 0 20px rgba(124, 58, 237, 0.8),
      0 0 30px rgba(6, 182, 212, 0.6);
  }
}

.animate-text-glow {
  animation: text-glow 3s ease-in-out infinite;
}

/* Responsive Typography */
@media (max-width: 768px) {
  body {
    font-size: 14px;
  }

  h1 {
    font-size: 2rem;
  }

  h2 {
    font-size: 1.75rem;
  }

  h3 {
    font-size: 1.25rem;
  }
}

// ============================================================
// UTILITY COMPONENTS (utils/animations.ts)
// ============================================================

import { motion } from 'framer-motion';

export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

export const fadeInLeft = {
  initial: { opacity: 0, x: -20 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
};

export const fadeInRight = {
  initial: { opacity: 0, x: 20 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
};

export const staggerContainer = {
  initial: {},
  whileInView: {},
  transition: {
    staggerChildren: 0.1,
  },
};

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8 },
  },
};

// ============================================================
// REUSABLE COMPONENTS (components/ui/)
// ============================================================

// Button Component
export function GlowButton({
  children,
  variant = 'primary',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }) {
  const isPrimary = variant === 'primary';

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`px-8 py-3 font-semibold rounded-lg transition-all ${
        isPrimary
          ? 'bg-gradient-to-r from-purple-600 to-cyan-600 text-white shadow-glow-md hover:shadow-glow-lg'
          : 'border-2 border-cyan-500 text-cyan-300 hover:bg-cyan-500/10'
      }`}
      {...props}
    >
      {children}
    </motion.button>
  );
}

// Glow Card Component
export function GlowCard({ children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <motion.div
      whileHover={{
        boxShadow: '0 0 40px rgba(124, 58, 237, 0.6)',
        y: -10,
      }}
      className="p-6 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-xl backdrop-blur-md hover-glow"
      {...props}
    >
      {children}
    </motion.div>
  );
}

// Section Title Component
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <motion.h2
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="text-5xl font-bold text-white mb-4 text-center gradient-text"
    >
      {children}
    </motion.h2>
  );
}

// Gradient Badge Component
export function GradientBadge({ children }: { children: React.ReactNode }) {
  return (
    <motion.span
      whileHover={{ scale: 1.1 }}
      className="inline-block px-4 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-full text-sm font-semibold cursor-default"
    >
      {children}
    </motion.span>
  );
}

// Tech Stack Badge Component
export function TechBadge({ tech }: { tech: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {tech.map((item, idx) => (
        <motion.span
          key={idx}
          whileHover={{ scale: 1.1, boxShadow: '0 0 15px rgba(6, 182, 212, 0.6)' }}
          className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 text-sm rounded-full cursor-default"
        >
          {item}
        </motion.span>
      ))}
    </div>
  );
}

// ============================================================
// PACKAGE.JSON DEPENDENCIES
// ============================================================

/*
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "next": "^14.0.0",
    "framer-motion": "^10.16.0",
    "tailwindcss": "^3.3.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/node": "^20.0.0",
    "typescript": "^5.0.0"
  }
}
*/
