/**
 * PORTFOLIO WEBSITE - Additional Components & Setup Guide
 */

// ============================================================
// SETUP INSTRUCTIONS
// ============================================================

/*

# 🚀 PORTFOLIO SETUP - QUICK START

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Step 1: Create Next.js Project
```bash
npx create-next-app@latest qa-portfolio --typescript --tailwind --eslint
cd qa-portfolio
```

## Step 2: Install Dependencies
```bash
npm install framer-motion
```

## Step 3: File Structure
```
qa-portfolio/
├── src/
│   ├── app/
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── sections/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── AboutSection.tsx
│   │   │   ├── SkillsSection.tsx
│   │   │   ├── ProjectsSection.tsx
│   │   │   ├── ExperienceSection.tsx
│   │   │   └── ContactSection.tsx
│   │   ├── ui/
│   │   │   ├── Button.tsx
│   │   │   ├── Card.tsx
│   │   │   └── Badge.tsx
│   │   └── layout/
│   │       ├── Navbar.tsx
│   │       └── Footer.tsx
│   └── utils/
│       └── animations.ts
├── tailwind.config.ts
├── next.config.ts
└── tsconfig.json
```

## Step 4: Update tailwind.config.ts
- Copy the Tailwind config from PORTFOLIO_STYLES.ts

## Step 5: Update globals.css
- Copy the CSS from PORTFOLIO_STYLES.ts

## Step 6: Add Components
- Copy component code from PORTFOLIO_CODE.tsx into respective files in src/components/

## Step 7: Update page.tsx
- Import and use all section components

## Step 8: Customize Content
- Replace placeholder text with your actual information
- Update project descriptions and links
- Add your real GitHub/LinkedIn URLs

## Step 9: Deploy
```bash
npm run build
npm run start
```

Or deploy to Vercel:
```bash
npm i -g vercel
vercel
```

*/

// ============================================================
// 6. EXPERIENCE/TIMELINE SECTION (Additional Component)
// ============================================================

'use client';

import { motion } from 'framer-motion';

interface TimelineEvent {
  year: string;
  title: string;
  company: string;
  description: string;
  achievements: string[];
  icon: string;
}

function TimelineDot({
  isActive,
  icon,
}: {
  isActive: boolean;
  icon: string;
}) {
  return (
    <motion.div
      className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-cyan-600 border-4 border-[#0B0F1A] flex items-center justify-center text-2xl cursor-pointer"
      animate={{
        boxShadow: isActive
          ? '0 0 30px rgba(124, 58, 237, 0.8)'
          : '0 0 10px rgba(124, 58, 237, 0.3)',
      }}
      transition={{ duration: 0.3 }}
    >
      {icon}
    </motion.div>
  );
}

function TimelineCard({
  event,
  index,
  isActive,
  onHover,
}: {
  event: TimelineEvent;
  index: number;
  isActive: boolean;
  onHover: (idx: number | null) => void;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.div
      className={`relative mb-8 md:mb-0 ${
        isEven ? 'md:ml-auto md:w-5/12 md:text-right' : 'md:w-5/12'
      }`}
      onMouseEnter={() => onHover(index)}
      onMouseLeave={() => onHover(null)}
    >
      {/* Connecting Line */}
      <div className="hidden md:block absolute top-16 w-full h-0.5 bg-gradient-to-r from-purple-600 to-cyan-600" />

      <TimelineCard.Content event={event} isActive={isActive} />
    </motion.div>
  );
}

TimelineCard.Content = function TimelineCardContent({
  event,
  isActive,
}: {
  event: TimelineEvent;
  isActive: boolean;
}) {
  return (
    <motion.div
      animate={{
        y: isActive ? -10 : 0,
        boxShadow: isActive
          ? '0 0 40px rgba(124, 58, 237, 0.6)'
          : '0 0 10px rgba(124, 58, 237, 0.2)',
      }}
      transition={{ duration: 0.3 }}
      className="p-6 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-lg backdrop-blur-md"
    >
      <motion.div
        animate={{ scale: isActive ? 1.05 : 1 }}
        className="text-sm font-bold text-cyan-400 mb-1"
      >
        {event.year}
      </motion.div>

      <h4 className="text-xl font-bold text-white mb-1">{event.title}</h4>
      <p className="text-purple-300 font-semibold mb-3">{event.company}</p>
      <p className="text-gray-400 mb-4 text-sm leading-relaxed">
        {event.description}
      </p>

      <ul className="space-y-2">
        {event.achievements.map((achievement, idx) => (
          <motion.li
            key={idx}
            initial={{ opacity: 0, x: -10 }}
            animate={isActive ? { opacity: 1, x: 0 } : { opacity: 0.6, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="text-sm text-gray-300 flex items-start"
          >
            <span className="text-cyan-400 mr-2">✓</span>
            <span>{achievement}</span>
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
};

export function ExperienceSection() {
  const [activeIndex, setActiveIndex] = motion.useState<number | null>(null);

  const timeline: TimelineEvent[] = [
    {
      year: '2024 - Present',
      title: 'Senior QA Automation Engineer',
      company: 'Current Company',
      description: 'Leading automation initiatives and mentoring junior engineers.',
      achievements: [
        'Led migration of 200+ legacy tests to modern Playwright',
        'Mentored 3 junior automation engineers',
        'Achieved 95%+ test reliability',
      ],
      icon: '🚀',
    },
    {
      year: '2025 - 2026',
      title: 'QA Automation Engineer',
      company: 'Previous Company',
      description: 'Designed and implemented scalable test automation frameworks.',
      achievements: [
        'Built Selenium framework for 50K+ daily tests',
        'Implemented CI/CD integration reducing deployment risk by 60%',
        'Created custom test reporting dashboards',
      ],
      icon: '⚡',
    },
    {
      year: '2025 - 2026',
      title: 'Junior QA Automation Engineer',
      company: 'First Automation Role',
      description: 'Transitioned from manual to automation testing.',
      achievements: [
        'Learned Selenium and Python fundamentals',
        'Automated 100+ manual test cases',
        'Mentored by senior engineers in test design',
      ],
      icon: '📚',
    },
    {
      year: '2025 - 2026',
      title: 'QA Manual Tester',
      company: 'Starting Company',
      description: 'Executed comprehensive testing and quality assurance.',
      achievements: [
        'Conducted daily regression testing',
        'Identified and documented 300+ bugs',
        'Collaborated with dev teams on issue resolution',
      ],
      icon: '✓',
    },
  ];

  return (
    <section className="min-h-screen bg-[#0B0F1A] py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-white mb-12 text-center"
        >
          Career Evolution
        </motion.h2>

        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-purple-600 to-cyan-600" />

          {/* Timeline Events */}
          <div className="space-y-8 md:flex md:flex-col md:space-y-0">
            {timeline.map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="relative">
                  <TimelineCard
                    event={event}
                    index={idx}
                    isActive={activeIndex === idx}
                    onHover={setActiveIndex}
                  />
                  {/* Dot positioned absolutely */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-0">
                    <TimelineCard.Content event={event} isActive={activeIndex === idx} />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// NAVBAR COMPONENT
// ============================================================

import { useState } from 'react';
const move = (e: MouseEvent) => {
  glow.style.left = e.clientX + 'px';
  glow.style.top = e.clientY + 'px';
};

window.addEventListener('mousemove', move);

return () => {
  window.removeEventListener('mousemove', move);
  document.body.removeChild(glow);
};
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { href: '#hero', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#work', label: 'Work' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 w-full z-50 bg-black/50 backdrop-blur-md border-b border-purple-500/30"
    >
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
        >
          Your Name
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              whileHover={{ color: '#22d3ee', textShadow: '0 0 10px rgba(6, 182, 212, 0.8)' }}
              className="text-gray-300 transition-all"
            >
              {link.label}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden"
          whileHover={{ scale: 1.1 }}
        >
          <svg
            className="w-6 h-6 text-cyan-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        className="md:hidden overflow-hidden bg-black/80"
      >
        <div className="flex flex-col gap-4 p-4">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-gray-300 hover:text-cyan-400">
              {link.label}
            </a>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
}

// ============================================================
// FOOTER COMPONENT
// ============================================================

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0F1A] border-t border-purple-500/30 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex justify-center gap-6 mb-8"
        >
          {[
            { name: 'GitHub', url: '#', icon: '📱' },
            { name: 'LinkedIn', url: '#', icon: '💼' },
            { name: 'Twitter', url: '#', icon: '𝕏' },
            { name: 'Email', url: 'mailto:hello@example.com', icon: '✉️' },
          ].map((social) => (
            <motion.a
              key={social.name}
              href={social.url}
              whileHover={{
                scale: 1.2,
                boxShadow: '0 0 20px rgba(6, 182, 212, 0.8)',
              }}
              className="w-12 h-12 rounded-full border-2 border-cyan-500/50 flex items-center justify-center text-lg hover:bg-cyan-500/10 transition-all"
              title={social.name}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-gradient-to-r from-purple-600 to-cyan-600 mb-8" />

        {/* Footer Content */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center text-gray-400 space-y-4"
        >
          <p className="text-sm">
            © {currentYear} Your Name. Crafted with precision and passion.
          </p>
          <p className="text-xs italic">
            "Quality is not an act, it is a habit." — Aristotle
          </p>
        </motion.div>
      </div>
    </footer>
  );
}

// ============================================================
// MOBILE OPTIMIZATION TIPS
// ============================================================

/*

## Mobile-First Design Considerations:

1. **Responsive Typography**
   - Hero H1: 2rem (mobile) → 3.5rem (desktop)
   - Section H2: 1.75rem (mobile) → 3rem (desktop)
   - Body: 14px (mobile) → 16px (desktop)

2. **Touch Targets**
   - Minimum 48x48px for buttons/links
   - Increased padding on mobile forms
   - Larger spacing between interactive elements

3. **Performance**
   - Lazy load images with next/image
   - Use dynamic imports for heavy components
   - Minify CSS and optimize bundle size
   - Cache Framer Motion animations

4. **Mobile Animations**
   - Reduce animation complexity on mobile
   - Disable parallax on mobile devices
   - Use transform: translateZ(0) for GPU acceleration
   - Reduce blur effects on lower-end devices

Example mobile optimization:
```tsx
const isMobile = useMediaQuery('(max-width: 768px)');

return (
  <motion.div
    animate={isMobile ? { y: 10 } : { y: 0 }}
    transition={{ duration: isMobile ? 0.5 : 1 }}
  >
    ...
  </motion.div>
);
```

5. **Form Handling**
   - Mobile keyboard doesn't overlap inputs
   - Use native date/time pickers where available
   - Implement proper form validation
   - Show clear error messages

*/

// ============================================================
// SEO & META TAGS (layout.tsx)
// ============================================================

/*

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Your Name - QA Automation Engineer & SDET',
  description: 'Crafting scalable automation frameworks and breaking systems before users do. Explore my portfolio of advanced testing solutions.',
  keywords: ['QA', 'Automation', 'SDET', 'Testing', 'Playwright', 'Selenium'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yourportfolio.com',
    siteName: 'Your Name Portfolio',
    title: 'Your Name - QA Automation Engineer',
    description: 'High-performance test automation frameworks and SDET solutions',
    images: [
      {
        url: 'https://yourportfolio.com/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Name - QA Automation Engineer',
    description: 'Crafting scalable automation frameworks',
    images: ['https://yourportfolio.com/og-image.png'],
  },
};

*/

// ============================================================
// PERFORMANCE OPTIMIZATION
// ============================================================

/*

## Image Optimization
- Use WebP format with fallbacks
- Lazy load images with next/image
- Implement LQIP (Low Quality Image Placeholder)

## Code Splitting
- Dynamic imports for heavy sections
- Lazy load components on scroll

## Animation Performance
- Use transform and opacity (GPU accelerated)
- Avoid animating width/height
- Use will-change sparingly
- Consider prefers-reduced-motion

## Bundle Size
- Next.js auto code splitting
- Tree-shake unused Tailwind styles
- Minimize Framer Motion bundle

## Lighthouse Scores Target
- Performance: > 90
- Accessibility: > 95
- Best Practices: > 90
- SEO: > 95

*/
