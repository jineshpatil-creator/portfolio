import { motion } from 'framer-motion';

export default function HeroSection() {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Jinesh Patil
      </motion.h1>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        QA Automation Engineer
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
      >
        I build scalable automation frameworks using Playwright, API testing, and CI/CD pipelines.
      </motion.p>

      <motion.div
        className="buttons"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.8 }}
      >
        <button className="btn-primary" onClick={() => scrollToSection('projects')}>
          View Projects
        </button>
        <button className="btn-secondary" onClick={() => scrollToSection('contact')}>
          Download Resume
        </button>
      </motion.div>
    </section>
  );
}
