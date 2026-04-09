import { motion } from 'framer-motion';
import MagneticElement from './MagneticElement';


export default function AboutSection() {
  const stats = [
    { number: '5+', label: 'Years Experience' },
    { number: '100+', label: 'Test Suites' },
    { number: '95%', label: 'Reliability' }
  ];

  return (
    <section id="about" style={{
      minHeight: '100vh',
      background: '#0B0F1A',
      padding: '80px 20px',
      paddingTop: '120px',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
      }}>
        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
            fontWeight: 900,
            color: '#ffffff',
            textAlign: 'center',
            marginBottom: '60px'
          }}
        >
          About Me
        </motion.h2>

        {/* 2 Column Layout */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'start',
          '@media (max-width: 768px)': {
            gridTemplateColumns: '1fr'
          }
        }} className="responsive-grid">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '30px'
            }}
          >
            <p style={{
              fontSize: '1.05rem',
              color: '#d1d5db',
              lineHeight: '1.7'
            }}>
              I'm a QA Automation Engineer passionate about building intelligent test systems that scale. With 5+ years of experience, I've transitioned from manual testing to designing enterprise-grade automation frameworks.
            </p>

            <div>
              <h3 style={{
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '12px'
              }}>
                My Philosophy
              </h3>
              <p style={{
                fontSize: '1rem',
                color: '#d1d5db',
                lineHeight: '1.7'
              }}>
                Quality isn't a checkpoint—it's woven into every deployment. I believe in automation that's maintainable, scalable, and serves the team's needs.
              </p>
            </div>

            <div>
              <h3 style={{
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '16px'
              }}>
                What Drives Me
              </h3>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '12px'
              }}>
                {[
                  'Building maintainable frameworks teams want to use',
                  'Preventing bugs before they reach production',
                  'Mentoring junior engineers in test design',
                  'Making quality a team superpower'
                ].map((item, idx) => (
                  <li key={idx} style={{
                    display: 'flex',
                    gap: '12px',
                    alignItems: 'flex-start',
                    color: '#d1d5db'
                  }}>
                    <span style={{
                      color: '#06B6D4',
                      fontSize: '1.2rem',
                      flexShrink: 0,
                      marginTop: '2px'
                    }}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '24px'
            }}
          >
            {stats.map((stat, idx) => (
              <MagneticElement key={idx}>
                <motion.div
                  whileHover={{ y: -5, boxShadow: '0 0 30px rgba(124, 58, 237, 0.3)' }}
                  style={{
                    padding: '30px',
                    background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(6, 182, 212, 0.1))',
                    border: '1px solid rgba(124, 58, 237, 0.3)',
                    borderRadius: '12px',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.6)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(124, 58, 237, 0.3)';
                  }}
                >
                  <div style={{
                    fontSize: '3rem',
                    fontWeight: 900,
                    background: 'linear-gradient(135deg, #a78bfa 0%, #22d3ee 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    marginBottom: '8px'
                  }}>
                    {stat.number}
                  </div>
                  <div style={{
                    fontSize: '1rem',
                    color: '#9ca3af'
                  }}>
                    {stat.label}
                  </div>
                </motion.div>
              </MagneticElement>
            ))}

            {/* Quote Card */}
            <motion.div
              whileHover={{ y: -5, boxShadow: '0 0 30px rgba(236, 72, 153, 0.2)' }}
              style={{
                padding: '30px',
                background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.1), rgba(124, 58, 237, 0.1))',
                border: '1px solid rgba(236, 72, 153, 0.3)',
                borderRadius: '12px',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'rgba(236, 72, 153, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'rgba(236, 72, 153, 0.3)';
              }}
            >
              <p style={{
                color: '#d1d5db',
                fontSize: '1rem',
                fontStyle: 'italic',
                lineHeight: '1.6',
                textAlign: 'center'
              }}>
                "Every test case is an opportunity to prevent a production incident."
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .responsive-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
