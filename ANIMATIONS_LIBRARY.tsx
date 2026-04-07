/**
 * ANIMATION LIBRARY - Copy-Paste Ready Code Snippets
 * All animations use Framer Motion - just import and use!
 */

import { motion } from 'framer-motion';

// ============================================================
// 1. SCROLL REVEAL ANIMATIONS
// ============================================================

// Fade In + Slide Up (most common)
export const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true }
};

// Fade In + Slide Down
export const fadeInDown = {
  initial: { opacity: 0, y: -20 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true }
};

// Fade In + Slide Left
export const fadeInLeft = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true }
};

// Fade In + Slide Right
export const fadeInRight = {
  initial: { opacity: 0, x: 30 },
  whileInView: { opacity: 1, x: 0 },
  transition: { duration: 0.6 },
  viewport: { once: true }
};

// Scale + Fade In
export const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  whileInView: { opacity: 1, scale: 1 },
  transition: { duration: 0.6 },
  viewport: { once: true }
};

// Usage:
// <motion.div {...fadeInUp}>Content</motion.div>

// ============================================================
// 2. STAGGER ANIMATIONS (for lists/grids)
// ============================================================

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,  // Delay between each child
      delayChildren: 0.1,    // Delay before first child
    }
  }
};

export const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

// Usage:
// <motion.div variants={containerVariants} initial="hidden" whileInView="visible">
//   <motion.div variants={childVariants}>Item 1</motion.div>
//   <motion.div variants={childVariants}>Item 2</motion.div>
// </motion.div>

// ============================================================
// 3. HOVER ANIMATIONS
// ============================================================

// Button Glow Effect
export function GlowButton() {
  return (
    <motion.button
      whileHover={{
        scale: 1.05,
        boxShadow: '0 0 30px rgba(124, 58, 237, 0.8)'
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 300 }}
    >
      Hover Me
    </motion.button>
  );
}

// Card Lift + Glow
export function LiftCard() {
  return (
    <motion.div
      whileHover={{
        y: -10,
        boxShadow: '0 20px 40px rgba(124, 58, 237, 0.6)'
      }}
      transition={{ duration: 0.3 }}
    >
      Card Content
    </motion.div>
  );
}

// Badge Pulse
export function PulseBadge({ children }) {
  return (
    <motion.span
      whileHover={{
        scale: 1.1,
        boxShadow: '0 0 15px rgba(6, 182, 212, 0.6)'
      }}
      transition={{ type: 'spring', stiffness: 400 }}
    >
      {children}
    </motion.span>
  );
}

// ============================================================
// 4. CONTINUOUS ANIMATIONS
// ============================================================

// Floating Motion
export function FloatingElement() {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0]
      }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut'
      }}
    >
      Content
    </motion.div>
  );
}

// Rotating Element
export function RotatingIcon() {
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
    >
      🔄
    </motion.div>
  );
}

// Pulsing Glow
export function PulsingGlow() {
  return (
    <motion.div
      animate={{
        boxShadow: [
          '0 0 10px rgba(124, 58, 237, 0.3)',
          '0 0 30px rgba(124, 58, 237, 0.8)',
          '0 0 10px rgba(124, 58, 237, 0.3)'
        ]
      }}
      transition={{ duration: 2, repeat: Infinity }}
    >
      Glowing Box
    </motion.div>
  );
}

// Morphing Gradient Background
export function MorphingGradient() {
  return (
    <motion.div
      animate={{
        background: [
          'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
          'linear-gradient(135deg, #06B6D4 0%, #EC4899 100%)',
          'linear-gradient(135deg, #EC4899 0%, #7C3AED 100%)',
          'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)'
        ]
      }}
      transition={{ duration: 8, repeat: Infinity }}
    >
      Content
    </motion.div>
  );
}

// ============================================================
// 5. TEXT ANIMATIONS
// ============================================================

// Typewriter Effect
export function TypewriterText({ text }) {
  return (
    <motion.div>
      {text.split('').map((char, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.05 }}
        >
          {char}
        </motion.span>
      ))}
    </motion.div>
  );
}

// Animated Text with Color Shift
export function ColorShiftText() {
  return (
    <motion.h1
      animate={{
        color: ['#E5E7EB', '#7C3AED', '#06B6D4', '#E5E7EB']
      }}
      transition={{ duration: 6, repeat: Infinity }}
    >
      Premium Quality
    </motion.h1>
  );
}

// Gradient Text Animation
export function AnimatedGradientText() {
  return (
    <motion.h2
      animate={{
        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
      }}
      transition={{ duration: 4, repeat: Infinity }}
      className="bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent"
      style={{ backgroundSize: '200% 200%' }}
    >
      Scalable Test Automation
    </motion.h2>
  );
}

// ============================================================
// 6. PAGE TRANSITION ANIMATIONS
// ============================================================

// Fade In Page Load
export const pageVariants = {
  initial: { opacity: 0 },
  in: { opacity: 1 },
  out: { opacity: 0 }
};

export const pageTransition = {
  duration: 0.5,
  ease: 'easeInOut'
};

// Usage in layout:
// <motion.div initial="initial" animate="in" exit="out" variants={pageVariants} transition={pageTransition}>
//   {children}
// </motion.div>

// ============================================================
// 7. SCROLL PARALLAX
// ============================================================

import { useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export function ParallaxSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className="relative h-screen"
    >
      Background moves slower than scroll
    </motion.div>
  );
}

// ============================================================
// 8. PROGRESS RING SVG ANIMATION
// ============================================================

export function AnimatedProgressRing({ percentage, size = 140 }) {
  const radius = size / 2 - 8;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <motion.svg width={size} height={size} className="transform -rotate-90">
      {/* Background circle */}
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#333"
        strokeWidth="8"
      />

      {/* Animated progress circle */}
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="url(#gradientPurpleCyan)"
        strokeWidth="8"
        strokeLinecap="round"
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        strokeDasharray={circumference}
      />

      {/* Gradient definition */}
      <defs>
        <linearGradient id="gradientPurpleCyan">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
    </motion.svg>
  );
}

// Usage:
// <AnimatedProgressRing percentage={90} size={140} />

// ============================================================
// 9. MODAL/OVERLAY ANIMATIONS
// ============================================================

export function AnimatedModal({ isOpen, onClose, children }) {
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 }
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.8, y: -50 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 300 }
    },
    exit: { opacity: 0, scale: 0.8, y: -50 }
  };

  return isOpen ? (
    <motion.div
      variants={backdropVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
      onClick={onClose}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center"
    >
      <motion.div
        variants={modalVariants}
        initial="hidden"
        animate="visible"
        exit="exit"
        onClick={(e) => e.stopPropagation()}
        className="bg-[#0B0F1A] border border-purple-500/30 rounded-xl p-8 max-w-md"
      >
        {children}
      </motion.div>
    </motion.div>
  ) : null;
}

// ============================================================
// 10. MICRO-INTERACTIONS (Under-The-Hood Polish)
// ============================================================

// Click Ripple Effect
export function RippleButton() {
  return (
    <motion.button
      whileTap={{
        background: 'radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 70%)'
      }}
      transition={{ duration: 0.3 }}
      className="relative overflow-hidden"
    >
      Click Me
    </motion.button>
  );
}

// Smooth Number Counter
export function CounterNumber({ target = 100 }) {
  const [count, setCount] = motion.useState(0);

  motion.useEffect(() => {
    let interval;
    if (count < target) {
      interval = setInterval(() => {
        setCount((prev) => Math.min(prev + 1, target));
      }, 10);
    }
    return () => clearInterval(interval);
  }, [count, target]);

  return <div>{count}%</div>;
}

// Animated Divider
export function AnimatedDivider() {
  return (
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: '100%' }}
      transition={{ duration: 1 }}
      className="h-1 bg-gradient-to-r from-purple-600 to-cyan-600"
    />
  );
}

// ============================================================
// 11. MOUSE TRACKING ANIMATIONS
// ============================================================

'use client';

import { useState } from 'react';

export function MouseGlowEffect() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  motion.useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <motion.div
      animate={{
        x: position.x - 100,
        y: position.y - 100
      }}
      transition={{ type: 'tween', duration: 0.1 }}
      className="fixed w-48 h-48 rounded-full bg-purple-600/20 blur-3xl pointer-events-none"
    />
  );
}

// ============================================================
// 12. ACCORDION/COLLAPSE ANIMATIONS
// ============================================================

export function AnimatedAccordion({ items }) {
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="space-y-2">
      {items.map((item, idx) => (
        <motion.div key={idx} className="border border-purple-500/30 rounded-lg overflow-hidden">
          {/* Header */}
          <motion.button
            onClick={() => setExpanded(expanded === idx ? null : idx)}
            className="w-full p-4 text-left font-semibold hover:bg-purple-500/10 flex items-center justify-between"
          >
            {item.title}
            <motion.div
              animate={{ rotate: expanded === idx ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              ▼
            </motion.div>
          </motion.button>

          {/* Content */}
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: expanded === idx ? 'auto' : 0,
              opacity: expanded === idx ? 1 : 0
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="p-4 text-gray-300 bg-purple-500/5">{item.content}</div>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

// ============================================================
// COMMON PARAMS & EASING FUNCTIONS
// ============================================================

/*

TRANSITION OPTIONS:
- duration: seconds
- delay: seconds before animation starts
- ease: 'linear', 'easeIn', 'easeOut', 'easeInOut', 'circIn', 'circOut', 'backIn', 'backOut', 'anticipate'
- type: 'spring' (physics-based), 'tween' (time-based)
- repeat: number of times to repeat
- repeatType: 'loop', 'reverse', 'mirror'

SPRING PARAMS:
- stiffness: 100-500 (higher = faster)
- damping: 10-60 (higher = less bouncy)
- mass: 1-10 (default 1)

VARIANTS:
- initial: starting state
- animate: target state
- whileHover: on hover
- whileTap: on click
- whileInView: when scrolled into view
- exit: when component unmounts

*/
