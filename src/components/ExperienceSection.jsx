import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ExperienceSection() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const timeline = [
    {
      year: '2024 - Present',
      title: 'Senior QA Automation Engineer',
      company: 'TechCorp',
      description: 'Leading automation initiatives and mentoring junior engineers.',
      achievements: [
        'Led migration of 200+ legacy tests to modern Playwright framework',
        'Mentored 3 junior automation engineers in test design',
        'Achieved 95%+ test reliability across 50+ features'
      ],
      icon: '🚀',
      color: '#7C3AED'
    },
    {
      year: '2022 - 2024',
      title: 'QA Automation Engineer',
      company: 'CloudSystems Inc',
      description: 'Designed and implemented scalable test automation frameworks.',
      achievements: [
        'Built Selenium-based framework processing 50K+ daily tests',
        'Implemented CI/CD integration reducing deployment risk by 60%',
        'Created custom test reporting dashboards in Python'
      ],
      icon: '⚡',
      color: '#06B6D4'
    },
    {
      year: '2021 - 2022',
      title: 'Junior QA Automation Engineer',
      company: 'StartupXYZ',
      description: 'Transitioned from manual to automation testing.',
      achievements: [
        'Automated 100+ manual test cases reducing testing time by 70%',
        'Learned Selenium, Python, and CI/CD fundamentals',
        'Mentored by senior engineers in test design principles'
      ],
      icon: '📚',
      color: '#EC4899'
    },
    {
      year: '2019 - 2021',
      title: 'QA Tester',
      company: 'QualityFirst',
      description: 'Executed comprehensive testing and quality assurance.',
      achievements: [
        'Conducted daily regression testing across web and mobile apps',
        'Identified and documented 300+ bugs with detailed reproduction steps',
        'Recognized for test effectiveness and process improvement ideas'
      ],
      icon: '✓',
      color: '#A78BFA'
    }
  ];

  return (
    <section id="experience" style={{
      minHeight: '100vh',
      background: '#0B0F1A',
      padding: '80px 20px',
      paddingTop: '120px',
      perspective: '1000px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background Gradient */}
      <div style={{
        position: 'absolute',
        width: '800px',
        height: '800px',
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.2) 0%, transparent 70%)',
        borderRadius: '50%',
        top: '-200px',
        left: '-200px',
        filter: 'blur(100px)',
        animation: 'float 8s ease-in-out infinite',
        pointerEvents: 'none'
      }} />

      <div style={{
        position: 'absolute',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(6, 182, 212, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        bottom: '-100px',
        right: '-100px',
        filter: 'blur(100px)',
        animation: 'float 10s ease-in-out infinite reverse',
        pointerEvents: 'none'
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        position: 'relative',
        zIndex: 10
      }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            textAlign: 'center',
            marginBottom: '80px'
          }}
        >
          <motion.h2
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            style={{
              fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
              fontWeight: 900,
              background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 50%, #EC4899 100%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '16px',
              textShadow: '0 0 60px rgba(124, 58, 237, 0.3)'
            }}
          >
            Career Evolution
          </motion.h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#9ca3af',
            marginTop: '12px'
          }}>
            My journey from manual testing to automation expertise
          </p>
        </motion.div>

        {/* Timeline Cards */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '40px',
          position: 'relative'
        }}>
          {/* Animated Timeline Line */}
          <div style={{
            position: 'absolute',
            left: '20px',
            top: 0,
            bottom: 0,
            width: '2px',
            background: 'linear-gradient(180deg, #7C3AED 0%, #06B6D4 50%, #EC4899 100%)',
            display: 'none',
            '@media (min-width: 768px)': {
              display: 'block',
              left: '50%',
              transform: 'translateX(-50%)'
            }
          }} />

          {timeline.map((event, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                position: 'relative'
              }}
            >
              {/* 3D Card with Perspective */}
              <motion.div
                animate={hoveredIndex === idx ? {
                  rotateY: 5,
                  rotateX: -5,
                  z: 50
                } : {
                  rotateY: 0,
                  rotateX: 0,
                  z: 0
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                style={{
                  perspective: '1000px',
                  transformStyle: 'preserve-3d'
                }}
              >
                <motion.div
                  animate={hoveredIndex === idx ? {
                    boxShadow: `0 30px 60px rgba(${event.color === '#7C3AED' ? '124, 58, 237' : event.color === '#06B6D4' ? '6, 182, 212' : '236, 72, 153'}, 0.6), 0 0 40px rgba(124, 58, 237, 0.3)`,
                    y: -15
                  } : {
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.3)',
                    y: 0
                  }}
                  transition={{ duration: 0.4 }}
                  style={{
                    padding: '40px',
                    background: `linear-gradient(135deg, rgba(${event.color === '#7C3AED' ? '124, 58, 237' : event.color === '#06B6D4' ? '6, 182, 212' : event.color === '#EC4899' ? '236, 72, 153' : '167, 139, 250'}, 0.15), rgba(${event.color === '#7C3AED' ? '124, 58, 237' : '6, 182, 212'}, 0.08))`,
                    border: `2px solid ${event.color}40`,
                    borderRadius: '16px',
                    backdropFilter: 'blur(20px)',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = event.color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = `${event.color}40`;
                  }}
                >
                  {/* Shimmer Effect */}
                  <motion.div
                    animate={hoveredIndex === idx ? {
                      x: ['100%', '-100%']
                    } : {
                      x: '-100%'
                    }}
                    transition={{ duration: 0.8, repeat: hoveredIndex === idx ? Infinity : 0 }}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
                      pointerEvents: 'none'
                    }}
                  />

                  <div style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    gap: '24px',
                    position: 'relative',
                    zIndex: 1
                  }}>
                    {/* 3D Icon */}
                    <motion.div
                      animate={hoveredIndex === idx ? {
                        rotateY: 360,
                        scale: 1.2
                      } : {
                        rotateY: 0,
                        scale: 1
                      }}
                      transition={{ duration: 0.6 }}
                      style={{
                        width: '80px',
                        height: '80px',
                        borderRadius: '50%',
                        background: `linear-gradient(135deg, ${event.color}, #06B6D4)`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '2rem',
                        flexShrink: 0,
                        boxShadow: `0 0 40px ${event.color}80`,
                        transform: 'perspective(1000px)',
                        transformStyle: 'preserve-3d'
                      }}
                    >
                      {event.icon}
                    </motion.div>

                    {/* Content */}
                    <div style={{
                      flex: 1,
                      minWidth: 0
                    }}>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'start',
                        flexWrap: 'wrap',
                        gap: '16px',
                        marginBottom: '16px'
                      }}>
                        <div>
                          <h3 style={{
                            fontSize: '1.5rem',
                            fontWeight: 700,
                            color: '#ffffff',
                            marginBottom: '4px'
                          }}>
                            {event.title}
                          </h3>
                          <p style={{
                            color: event.color,
                            fontWeight: 600,
                            fontSize: '1rem'
                          }}>
                            {event.company}
                          </p>
                        </div>
                        <motion.div
                          animate={hoveredIndex === idx ? { scale: 1.1 } : { scale: 1 }}
                          style={{
                            padding: '8px 16px',
                            background: `linear-gradient(135deg, ${event.color}20, ${event.color}10)`,
                            border: `1px solid ${event.color}60`,
                            borderRadius: '20px',
                            color: event.color,
                            fontWeight: 600,
                            fontSize: '0.9rem',
                            whiteSpace: 'nowrap'
                          }}
                        >
                          {event.year}
                        </motion.div>
                      </div>

                      <p style={{
                        color: '#d1d5db',
                        fontSize: '1rem',
                        lineHeight: '1.6',
                        marginBottom: '16px'
                      }}>
                        {event.description}
                      </p>

                      {/* Achievements */}
                      <motion.ul
                        initial={{ opacity: 0, height: 0 }}
                        animate={hoveredIndex === idx ? { opacity: 1, height: 'auto' } : { opacity: 0.6, height: 'auto' }}
                        style={{
                          listStyle: 'none',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '8px'
                        }}
                      >
                        {event.achievements.map((achievement, aidx) => (
                          <motion.li
                            key={aidx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={hoveredIndex === idx ? { opacity: 1, x: 0 } : { opacity: 0.6, x: 0 }}
                            transition={{ delay: aidx * 0.05 }}
                            style={{
                              fontSize: '0.9rem',
                              color: '#d1d5db',
                              display: 'flex',
                              gap: '8px',
                              alignItems: 'flex-start'
                            }}
                          >
                            <span style={{ color: event.color, flexShrink: 0 }}>✓</span>
                            <span>{achievement}</span>
                          </motion.li>
                        ))}
                      </motion.ul>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) translateX(0px);
          }
          50% {
            transform: translateY(30px) translateX(20px);
          }
        }

        @supports (transform: perspective(1000px)) {
          * {
            --webkit-perspective: 1000px;
          }
        }
      `}</style>
    </section>
  );
}
