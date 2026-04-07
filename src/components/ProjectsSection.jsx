import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ProjectsSection() {
  const [hoveredCard, setHoveredCard] = useState(null);

  const projects = [
    {
      title: 'Enterprise E2E Test Automation Framework',
      impact: '80% reduction in manual testing',
      description: 'Built scalable Playwright framework processing 50K+ daily tests with parallel execution achieving 30-minute full regression runs.',
      tech: ['Playwright', 'TypeScript', 'GitHub Actions', 'AWS S3'],
      color: '#7C3AED'
    },
    {
      title: 'Mobile Test Automation Suite',
      impact: '95% test coverage',
      description: 'Designed Appium framework for iOS/Android with CI/CD pipeline integration and auto-reporting to Slack.',
      tech: ['Appium', 'Python', 'TestNG', 'Docker'],
      color: '#06B6D4'
    },
    {
      title: 'API & ETL Data Validation',
      impact: 'Automated 500K+ daily transactions',
      description: 'Custom Python framework for API testing and ETL pipeline validation with production monitoring.',
      tech: ['Python', 'PyTest', 'AWS Lambda', 'CloudWatch'],
      color: '#EC4899'
    },
    {
      title: 'Performance & Load Testing',
      impact: '35% response time improvement',
      description: 'JMeter framework for microservices testing with Grafana dashboard for continuous monitoring.',
      tech: ['JMeter', 'Grafana', 'InfluxDB', 'AWS'],
      color: '#A78BFA'
    }
  ];

  return (
    <section id="projects" style={{
      minHeight: '100vh',
      background: '#0B0F1A',
      padding: '80px 20px',
      paddingTop: '120px',
      perspective: '1200px',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Animated Background */}
      <div style={{
        position: 'absolute',
        width: '700px',
        height: '700px',
        background: 'radial-gradient(circle, rgba(124, 58, 237, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        top: '-100px',
        right: '-200px',
        filter: 'blur(100px)',
        animation: 'pulse 8s ease-in-out infinite',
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
          initial={{ opacity: 0, y: 20 }}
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
              marginBottom: '20px'
            }}
          >
            Featured Work
          </motion.h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#9ca3af'
          }}>
            High-impact automation projects with 3D perspective
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '40px',
          perspective: '1200px'
        }}>
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40, rotateX: -20 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: idx * 0.15, duration: 0.7, type: 'spring' }}
              viewport={{ once: true }}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                perspective: '1000px',
                transformStyle: 'preserve-3d'
              }}
            >
              {/* 3D Card Container */}
              <motion.div
                animate={hoveredCard === idx ? {
                  rotateY: 8,
                  rotateX: -5,
                  y: -20,
                  scale: 1.05
                } : {
                  rotateY: 0,
                  rotateX: 0,
                  y: 0,
                  scale: 1
                }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                style={{
                  transformStyle: 'preserve-3d',
                  perspective: '1000px'
                }}
              >
                <motion.div
                  animate={hoveredCard === idx ? {
                    boxShadow: `0 40px 80px rgba(${project.color === '#7C3AED' ? '124, 58, 237' : project.color === '#06B6D4' ? '6, 182, 212' : project.color === '#EC4899' ? '236, 72, 153' : '167, 139, 250'}, 0.8), 0 0 60px rgba(${project.color === '#7C3AED' ? '124, 58, 237' : '6, 182, 212'}, 0.4)`,
                    border: `2px solid ${project.color}`
                  } : {
                    boxShadow: `0 10px 30px rgba(0, 0, 0, 0.3), 0 0 20px ${project.color}30`,
                    border: `2px solid ${project.color}40`
                  }}
                  transition={{ duration: 0.3 }}
                  style={{
                    padding: '40px',
                    background: `linear-gradient(135deg, rgba(${project.color === '#7C3AED' ? '124, 58, 237' : project.color === '#06B6D4' ? '6, 182, 212' : project.color === '#EC4899' ? '236, 72, 153' : '167, 139, 250'}, 0.12), rgba(${project.color === '#7C3AED' ? '124, 58, 237' : '6, 182, 212'}, 0.06))`,
                    borderRadius: '16px',
                    backdropFilter: 'blur(20px)',
                    position: 'relative',
                    overflow: 'hidden',
                    transformStyle: 'preserve-3d',
                    minHeight: '400px',
                    display: 'flex',
                    flexDirection: 'column'
                  }}
                >
                  {/* Animated Gradient Border */}
                  <motion.div
                    animate={hoveredCard === idx ? {
                      opacity: 1,
                      x: ['0%', '100%']
                    } : {
                      opacity: 0,
                      x: '-100%'
                    }}
                    transition={{ duration: 1.5, repeat: hoveredCard === idx ? Infinity : 0 }}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      background: `linear-gradient(90deg, transparent 0%, ${project.color}40 50%, transparent 100%)`,
                      pointerEvents: 'none'
                    }}
                  />

                  {/* Content */}
                  <div style={{
                    position: 'relative',
                    zIndex: 1,
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px'
                  }}>
                    <div>
                      <h3 style={{
                        fontSize: '1.4rem',
                        fontWeight: 700,
                        color: '#ffffff',
                        marginBottom: '12px',
                        lineHeight: '1.3'
                      }}>
                        {project.title}
                      </h3>

                      <motion.div
                        whileHover={{ scale: 1.08, letterSpacing: '0.5px' }}
                        style={{
                          display: 'inline-block',
                          padding: '8px 16px',
                          background: `linear-gradient(135deg, ${project.color}, #06B6D4)`,
                          borderRadius: '20px',
                          color: '#ffffff',
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          boxShadow: `0 0 20px ${project.color}60`,
                          cursor: 'pointer',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {project.impact}
                      </motion.div>
                    </div>

                    <p style={{
                      fontSize: '0.95rem',
                      color: '#d1d5db',
                      lineHeight: '1.6'
                    }}>
                      {project.description}
                    </p>

                    {/* Tech Stack */}
                    <div style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: '8px',
                      marginTop: 'auto'
                    }}>
                      {project.tech.map((tech, i) => (
                        <motion.span
                          key={i}
                          whileHover={{ scale: 1.1, y: -3 }}
                          style={{
                            padding: '6px 12px',
                            background: `${project.color}20`,
                            border: `1px solid ${project.color}60`,
                            color: project.color,
                            fontSize: '0.8rem',
                            borderRadius: '20px',
                            cursor: 'pointer',
                            transition: 'all 0.3s ease'
                          }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <motion.div
                    animate={hoveredCard === idx ? {
                      opacity: 1,
                      y: 0
                    } : {
                      opacity: 0.8,
                      y: 10
                    }}
                    style={{
                      display: 'flex',
                      gap: '12px',
                      marginTop: '20px',
                      position: 'relative',
                      zIndex: 2
                    }}
                  >
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      style={{
                        flex: 1,
                        padding: '12px 16px',
                        background: `linear-gradient(135deg, ${project.color}, #06B6D4)`,
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        boxShadow: `0 0 15px ${project.color}40`,
                        transition: 'all 0.3s ease',
                        fontFamily: 'inherit'
                      }}
                    >
                      GitHub
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      style={{
                        flex: 1,
                        padding: '12px 16px',
                        background: 'transparent',
                        color: project.color,
                        border: `1px solid ${project.color}`,
                        borderRadius: '8px',
                        fontWeight: 600,
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                        transition: 'all 0.3s ease',
                        fontFamily: 'inherit'
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = `${project.color}20`;
                        e.target.style.boxShadow = `0 0 15px ${project.color}40`;
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = 'transparent';
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      View Demo
                    </motion.button>
                  </motion.div>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.8;
          }
          50% {
            transform: scale(1.1);
            opacity: 1;
          }
        }
      `}</style>
    </section>
  );
}
