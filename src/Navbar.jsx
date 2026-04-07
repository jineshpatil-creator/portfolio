import { motion } from 'framer-motion';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Skills', id: 'skills' },
    { label: 'Projects', id: 'projects' },
    { label: 'Experience', id: 'experience' },
    { label: 'Contact', id: 'contact' }
  ];

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: 'fixed',
        width: '100%',
        top: 0,
        zIndex: 50,
        background: 'linear-gradient(180deg, rgba(11, 15, 26, 0.95) 0%, rgba(11, 15, 26, 0.8) 100%)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(124, 58, 237, 0.2)',
        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.3)'
      }}
    >
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '16px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        {/* Logo */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          onClick={() => scrollToSection('hero')}
          style={{
            background: 'linear-gradient(135deg, #a78bfa 0%, #22d3ee 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '1.4rem',
            fontWeight: 900,
            border: 'none',
            cursor: 'pointer',
            padding: 0,
            fontFamily: 'inherit'
          }}
        >
          Jinesh QA 🚀
        </motion.button>

        {/* Desktop Nav Links */}
        <div style={{
          display: 'none',
          '@media (min-width: 768px)': {
            display: 'flex'
          },
          gap: '32px',
          alignItems: 'center'
        }} className="nav-desktop">
          {navItems.map((item, idx) => (
            <motion.button
              key={idx}
              whileHover={{ color: '#7C3AED' }}
              onClick={() => scrollToSection(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: '#d1d5db',
                fontSize: '0.95rem',
                fontWeight: 500,
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                padding: 0,
                fontFamily: 'inherit'
              }}
              onMouseEnter={(e) => e.target.style.color = '#a78bfa'}
              onMouseLeave={(e) => e.target.style.color = '#d1d5db'}
            >
              {item.label}
            </motion.button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          style={{
            display: 'none',
            '@media (max-width: 767px)': {
              display: 'flex'
            },
            background: 'transparent',
            border: '2px solid rgba(124, 58, 237, 0.5)',
            width: '40px',
            height: '40px',
            borderRadius: '8px',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
            cursor: 'pointer',
            fontSize: '1.5rem',
            padding: 0,
            fontFamily: 'inherit'
          }}
          className="nav-mobile-btn"
        >
          ☰
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ opacity: 0, height: 0 }}
        animate={isOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
        transition={{ duration: 0.3 }}
        style={{
          overflow: 'hidden',
          display: 'none',
          '@media (max-width: 767px)': {
            display: 'block'
          },
          background: 'rgba(11, 15, 26, 0.95)',
          borderTop: '1px solid rgba(124, 58, 237, 0.2)'
        }}
        className="nav-mobile-menu"
      >
        <div style={{
          padding: '16px 24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px'
        }}>
          {navItems.map((item, idx) => (
            <button
              key={idx}
              onClick={() => scrollToSection(item.id)}
              style={{
                background: 'none',
                border: 'none',
                color: '#d1d5db',
                fontSize: '1rem',
                fontWeight: 500,
                cursor: 'pointer',
                padding: '12px 16px',
                borderRadius: '6px',
                textAlign: 'left',
                transition: 'all 0.3s ease',
                fontFamily: 'inherit'
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(124, 58, 237, 0.1)';
                e.target.style.color = '#a78bfa';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'none';
                e.target.style.color = '#d1d5db';
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </motion.div>

      <style>{`
        @media (min-width: 768px) {
          .nav-desktop {
            display: flex !important;
          }
          .nav-mobile-btn {
            display: none !important;
          }
          .nav-mobile-menu {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .nav-desktop {
            display: none !important;
          }
          .nav-mobile-btn {
            display: flex !important;
          }
        }
      `}</style>
    </motion.nav>
  );
}
