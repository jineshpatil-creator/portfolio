import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{
      background: '#0B0F1A',
      borderTop: '1px solid rgba(124, 58, 237, 0.2)',
      padding: '60px 20px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Gradient Divider */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: '2px',
        background: 'linear-gradient(90deg, transparent 0%, #7C3AED 25%, #06B6D4 50%, #EC4899 75%, transparent 100%)'
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Main Footer Content */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: '40px',
          marginBottom: '40px',
          '@media (max-width: 768px)': {
            gridTemplateColumns: '1fr'
          }
        }} className="footer-grid">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: 700,
              background: 'linear-gradient(135deg, #a78bfa 0%, #22d3ee 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '12px'
            }}>
              Jinesh QA 🚀
            </h3>
            <p style={{
              color: '#9ca3af',
              fontSize: '0.95rem',
              lineHeight: '1.6'
            }}>
              Crafting scalable automation frameworks & breaking systems before users do
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              color: '#ffffff',
              fontWeight: 600,
              marginBottom: '16px'
            }}>
              Navigation
            </h4>
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} style={{
                    color: '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#7C3AED';
                      e.target.style.textShadow = '0 0 10px rgba(124, 58, 237, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#9ca3af';
                      e.target.style.textShadow = 'none';
                    }}
                  >
                    → {link}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              color: '#ffffff',
              fontWeight: 600,
              marginBottom: '16px'
            }}>
              Resources
            </h4>
            <ul style={{
              listStyle: 'none',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px'
            }}>
              {['GitHub Repos', 'Blog Posts', 'Frameworks', 'Documentation'].map((resource) => (
                <li key={resource}>
                  <a href="#" style={{
                    color: '#9ca3af',
                    textDecoration: 'none',
                    fontSize: '0.95rem',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                    onMouseEnter={(e) => {
                      e.target.style.color = '#06B6D4';
                      e.target.style.textShadow = '0 0 10px rgba(6, 182, 212, 0.5)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = '#9ca3af';
                      e.target.style.textShadow = 'none';
                    }}
                  >
                    → {resource}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          viewport={{ once: true }}
          style={{
            paddingTop: '40px',
            borderTop: '1px solid rgba(124, 58, 237, 0.2)',
            marginBottom: '40px'
          }}
        >
          <h4 style={{
            color: '#ffffff',
            fontWeight: 600,
            marginBottom: '16px',
            textAlign: 'center'
          }}>
            Connect With Me
          </h4>
          <div style={{
            display: 'flex',
            gap: '12px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            {[
              { name: 'GitHub', icon: '🐙', url: 'https://github.com' },
              { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
              { name: 'Twitter', icon: '𝕏', url: 'https://twitter.com' },
              { name: 'Email', icon: '✉️', url: 'mailto:hello@example.com' }
            ].map((social) => (
              <motion.a
                key={social.name}
                href={social.url}
                target={social.name !== 'Email' ? '_blank' : undefined}
                rel={social.name !== 'Email' ? 'noopener noreferrer' : undefined}
                whileHover={{ scale: 1.2 }}
                style={{
                  width: '44px',
                  height: '44px',
                  borderRadius: '50%',
                  border: '2px solid rgba(6, 182, 212, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.3rem',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(6, 182, 212, 0.1)';
                  e.target.style.borderColor = '#06B6D4';
                  e.target.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.borderColor = 'rgba(6, 182, 212, 0.5)';
                  e.target.style.boxShadow = 'none';
                }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          viewport={{ once: true }}
          style={{
            paddingTop: '20px',
            borderTop: '1px solid rgba(124, 58, 237, 0.2)',
            textAlign: 'center'
          }}
        >
          <p style={{
            color: '#6b7280',
            fontSize: '0.9rem',
            marginBottom: '12px'
          }}>
            © {currentYear} Jinesh. Crafted with precision and passion.
          </p>
          <p style={{
            color: '#6b7280',
            fontSize: '0.85rem',
            fontStyle: 'italic'
          }}>
            "Quality is not an act, it is a habit." — Aristotle
          </p>
          <p style={{
            color: '#9ca3af',
            fontSize: '0.8rem',
            marginTop: '12px'
          }}>
            Built with React • Vite • Tailwind CSS • Framer Motion ✨
          </p>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
