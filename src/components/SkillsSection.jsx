import { motion } from 'framer-motion';

function SkillRing({ skill }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (skill.level / 100) * circumference;

  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '12px'
      }}
    >
      <svg width="120" height="120" style={{ dropShadow: '0 0 20px rgba(124, 58, 237, 0.3)' }}>
        <circle cx="60" cy="60" r={radius} fill="none" stroke="#1e293b" strokeWidth="5" />
        <motion.circle
          cx="60"
          cy="60"
          r={radius}
          fill="none"
          stroke="url(#grad)"
          strokeWidth="5"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          strokeDasharray={circumference}
          viewport={{ once: true }}
          style={{ transform: 'rotate(-90deg)', transformOrigin: '60px 60px' }}
        />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
      </svg>
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontSize: '1.5rem',
          fontWeight: 700,
          color: '#ffffff'
        }}>
          {skill.level}%
        </div>
        <div style={{
          fontSize: '0.85rem',
          color: '#9ca3af'
        }}>
          {skill.name}
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillsSection() {
  const skills = [
    { name: 'Playwright', level: 95 },
    { name: 'Selenium', level: 90 },
    { name: 'Cypress', level: 80 },
    { name: 'Appium', level: 75 },
    { name: 'Python', level: 92 },
    { name: 'TypeScript', level: 88 },
    { name: 'JavaScript', level: 90 },
    { name: 'Java', level: 80 }
  ];

  return (
    <section id="skills" style={{
      minHeight: '100vh',
      background: '#0B0F1A',
      padding: '80px 20px',
      paddingTop: '120px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            textAlign: 'center',
            marginBottom: '60px'
          }}
        >
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
            fontWeight: 900,
            color: '#ffffff',
            marginBottom: '20px'
          }}>
            Skills & Expertise
          </h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#9ca3af'
          }}>
            Proficient in modern testing frameworks and automation
          </p>
        </motion.div>

        {/* Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '40px',
          justifyItems: 'center'
        }}>
          {skills.map((skill, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05, duration: 0.5 }}
              viewport={{ once: true }}
            >
              <SkillRing skill={skill} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
