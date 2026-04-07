/**
 * PORTFOLIO WEBSITE - React/Next.js Component Examples
 * Tech Stack: Next.js 14 + TypeScript + Tailwind CSS + Framer Motion
 */

// ============================================================
// 1. HERO SECTION
// ============================================================

'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export function HeroSection() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-[#0B0F1A] overflow-hidden">
      {/* Animated Gradient Background */}
      <motion.div
        animate={{
          background: [
            'conic-gradient(from 0deg, #7C3AED 0%, #06B6D4 50%, #EC4899 100%)',
            'conic-gradient(from 90deg, #06B6D4 0%, #EC4899 50%, #7C3AED 100%)',
            'conic-gradient(from 180deg, #EC4899 0%, #7C3AED 50%, #06B6D4 100%)',
            'conic-gradient(from 270deg, #7C3AED 0%, #06B6D4 50%, #EC4899 100%)',
          ],
        }}
        transition={{ duration: 15, repeat: Infinity }}
        className="absolute inset-0 opacity-10"
      />

      {/* Floating Code Blocks Background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-20 left-10 w-40 h-32 border border-purple-500/30 rounded-lg p-4 backdrop-blur-sm"
        >
          <code className="text-xs text-cyan-300">
            await page.click();<br />
            await expect().toPass();
          </code>
        </motion.div>

        <motion.div
          animate={{ y: [20, 0, 20] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
          className="absolute bottom-20 right-10 w-40 h-32 border border-cyan-500/30 rounded-lg p-4 backdrop-blur-sm"
        >
          <code className="text-xs text-pink-300">
            test('validates form');<br />
            expect(result).toBe(true);
          </code>
        </motion.div>
      </div>

      {/* Glow Cursor Effect */}
      <motion.div
        animate={{
          x: position.x - 100,
          y: position.y - 100,
        }}
        className="fixed w-48 h-48 rounded-full bg-purple-600/20 blur-3xl pointer-events-none"
        style={{ filter: 'blur(40px)' }}
      />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative z-10 text-center px-4"
      >
        <motion.h1
          className="text-6xl md:text-7xl font-bold text-white mb-4"
          initial={{ letterSpacing: '0.5em', opacity: 0 }}
          animate={{ letterSpacing: '0em', opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Your Name
        </motion.h1>

        <motion.p
          className="text-2xl md:text-3xl bg-gradient-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          QA Automation Engineer | SDET
        </motion.p>

        <motion.p
          className="text-lg text-gray-300 max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Crafting scalable automation frameworks & breaking systems before users do
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex gap-4 justify-center flex-wrap"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(124, 58, 237, 0.8)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-2xl transition-all"
          >
            Explore My Work
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(6, 182, 212, 0.8)' }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-cyan-500 text-cyan-300 font-semibold rounded-lg hover:bg-cyan-500/10 transition-all"
          >
            Get In Touch
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-cyan-500 rounded-full flex items-start justify-center p-2">
          <motion.div className="w-1 h-2 bg-cyan-500 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
}

// ============================================================
// 2. ABOUT SECTION
// ============================================================

export function AboutSection() {
  const stats = [
    { label: '5+ Years', value: 'Testing Experience' },
    { label: '100+', value: 'Automated Suites' },
    { label: '95%', value: 'Test Reliability' },
  ];

  return (
    <section className="min-h-screen bg-[#0B0F1A] py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-bold text-white mb-12 text-center"
        >
          About Me
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 text-gray-300"
          >
            <p className="text-lg leading-relaxed">
              I'm a QA Automation Engineer passionate about building intelligent test systems that scale.
            </p>

            <div>
              <h3 className="text-xl font-semibold text-white mb-3">My Journey</h3>
              <p className="leading-relaxed">
                Started as a manual QA tester → discovered the power of automation → now designing
                end-to-end testing frameworks and CI/CD pipelines that ship faster and safer.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-3">What Drives Me</h3>
              <ul className="space-y-2">
                <li>✓ Solving complex testing challenges with elegant solutions</li>
                <li>✓ Building maintainable frameworks teams actually want to use</li>
                <li>✓ Preventing bugs before they reach users</li>
                <li>✓ Making quality a team superpower</li>
              </ul>
            </div>
          </motion.div>

          {/* Right: Stats Cards */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                whileHover={{
                  boxShadow: '0 0 30px rgba(124, 58, 237, 0.6)',
                  y: -5
                }}
                className="p-6 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/30 rounded-lg backdrop-blur-md"
              >
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                  {stat.label}
                </div>
                <div className="text-gray-400">{stat.value}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 3. SKILLS SECTION - Interactive Progress Rings
// ============================================================

interface Skill {
  name: string;
  level: number; // 0-100
  category: string;
}

function SkillRing({ skill }: { skill: Skill }) {
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (skill.level / 100) * circumference;

  return (
    <motion.div
      whileHover={{ scale: 1.1 }}
      className="flex flex-col items-center"
    >
      <svg width="140" height="140" className="transform -rotate-90">
        <circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="#333"
          strokeWidth="8"
        />
        <motion.circle
          cx="70"
          cy="70"
          r={radius}
          fill="none"
          stroke="url(#grad)"
          strokeWidth="8"
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset }}
          transition={{ duration: 1.5 }}
          strokeDasharray={circumference}
        />
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute text-center">
        <div className="text-xl font-bold text-white">{skill.level}%</div>
        <div className="text-xs text-gray-400 mt-1">{skill.name}</div>
      </div>
    </motion.div>
  );
}

export function SkillsSection() {
  const skills: Skill[] = [
    { name: 'Playwright', level: 95, category: 'Automation' },
    { name: 'Selenium', level: 90, category: 'Automation' },
    { name: 'Python', level: 92, category: 'Languages' },
    { name: 'TypeScript', level: 88, category: 'Languages' },
    { name: 'API Testing', level: 90, category: 'Testing' },
    { name: 'E2E Testing', level: 92, category: 'Testing' },
    { name: 'CI/CD', level: 85, category: 'DevOps' },
    { name: 'Docker', level: 82, category: 'DevOps' },
  ];

  const categories = ['Automation', 'Languages', 'Testing', 'DevOps'];

  return (
    <section className="min-h-screen bg-[#0B0F1A] py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-white mb-4 text-center"
        >
          Skills & Expertise
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-400 text-center mb-12"
        >
          Proficient in modern testing frameworks and automation technologies
        </motion.p>

        {categories.map((category, catIdx) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: catIdx * 0.1 }}
            className="mb-16"
          >
            <h3 className="text-2xl font-semibold text-white mb-8 text-center">{category}</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative">
              {skills
                .filter(s => s.category === category)
                .map((skill, idx) => (
                  <div key={idx} className="flex justify-center">
                    <SkillRing skill={skill} />
                  </div>
                ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ============================================================
// 4. PROJECTS SECTION
// ============================================================

interface Project {
  title: string;
  impact: string;
  description: string;
  tech: string[];
  featured?: boolean;
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <motion.div
      whileHover={{
        y: -15,
        boxShadow: '0 0 40px rgba(124, 58, 237, 0.6)',
      }}
      className={`relative overflow-hidden rounded-xl border border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 backdrop-blur-md ${
        featured ? 'md:col-span-2 md:row-span-2' : ''
      }`}
    >
      {/* Glow Border Animation */}
      <motion.div
        animate={{
          boxShadow: [
            'inset 0 0 0 0 rgba(124, 58, 237, 0.2)',
            'inset 0 0 20px 0 rgba(124, 58, 237, 0.4)',
            'inset 0 0 0 0 rgba(124, 58, 237, 0.2)',
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute inset-0"
      />

      <div className="relative z-10 p-8">
        <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>

        <div className="inline-block bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-3 py-1 rounded-full text-sm font-semibold mb-4">
          {project.impact}
        </div>

        <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tech.map((tech, idx) => (
            <motion.span
              key={idx}
              whileHover={{ scale: 1.1, boxShadow: '0 0 15px rgba(6, 182, 212, 0.6)' }}
              className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 text-cyan-300 text-sm rounded-full cursor-default"
            >
              {tech}
            </motion.span>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex gap-3">
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#"
            className="px-4 py-2 bg-purple-600/50 hover:bg-purple-600 text-white rounded-lg transition-colors text-sm font-medium"
          >
            GitHub
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#"
            className="px-4 py-2 border border-cyan-500 text-cyan-300 hover:bg-cyan-500/10 rounded-lg transition-colors text-sm font-medium"
          >
            View Demo
          </motion.a>
        </div>
      </div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const projects: Project[] = [
    {
      title: 'Enterprise E2E Test Automation Framework',
      impact: 'Reduced manual testing by 80%',
      description: 'Built scalable Playwright framework processing 50K+ daily tests with parallel execution achieving 30-min full regression runs.',
      tech: ['Playwright', 'TypeScript', 'GitHub Actions', 'AWS S3'],
      featured: true,
    },
    {
      title: 'Mobile Test Automation Suite',
      impact: '95% test coverage',
      description: 'Designed Appium framework for iOS/Android with CI/CD pipeline and auto-reporting.',
      tech: ['Appium', 'Python', 'Jenkins', 'Docker'],
    },
    {
      title: 'API & ETL Validation Framework',
      impact: 'Automated 500K+ daily transactions',
      description: 'Custom Python framework for API testing and ETL pipeline validation integrated with production monitoring.',
      tech: ['Python', 'PyTest', 'AWS Lambda', 'CloudWatch'],
    },
    {
      title: 'Performance & Load Testing',
      impact: '35% response time improvement',
      description: 'JMeter framework for microservices performance testing with Grafana dashboard for continuous monitoring.',
      tech: ['JMeter', 'Grafana', 'InfluxDB', 'AWS'],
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
          Featured Work
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px] md:auto-rows-[350px]">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
            >
              <ProjectCard project={project} featured={project.featured} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// 5. CONTACT SECTION
// ============================================================

export function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission
  };

  return (
    <section className="min-h-screen bg-[#0B0F1A] py-20 px-4 flex items-center">
      <div className="max-w-2xl mx-auto w-full">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold text-white mb-4 text-center"
        >
          Let's Work Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-center mb-12"
        >
          Have an interesting challenge? Let's connect—I'm always open to meaningful conversations.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          onSubmit={handleSubmit}
          className="space-y-6"
        >
          {/* Name Input */}
          <div>
            <input
              type="text"
              placeholder="Your Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-transparent border-2 border-purple-500/50 focus:border-purple-400 text-white placeholder-gray-500 rounded-lg focus:outline-none transition-all"
            />
          </div>

          {/* Email Input */}
          <div>
            <input
              type="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              className="w-full px-4 py-3 bg-transparent border-2 border-purple-500/50 focus:border-cyan-400 text-white placeholder-gray-500 rounded-lg focus:outline-none transition-all"
            />
          </div>

          {/* Message Input */}
          <div>
            <textarea
              placeholder="Tell me about your project..."
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-3 bg-transparent border-2 border-purple-500/50 focus:border-cyan-400 text-white placeholder-gray-500 rounded-lg focus:outline-none transition-all resize-none"
            />
          </div>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(124, 58, 237, 0.8)' }}
            whileTap={{ scale: 0.95 }}
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-cyan-600 text-white font-semibold rounded-lg hover:shadow-2xl transition-all"
          >
            Send Message
          </motion.button>
        </motion.form>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center gap-6 mt-12"
        >
          {['GitHub', 'LinkedIn', 'Twitter', 'Email'].map((social) => (
            <motion.a
              key={social}
              whileHover={{
                scale: 1.2,
                boxShadow: '0 0 20px rgba(6, 182, 212, 0.8)',
              }}
              href="#"
              className="w-12 h-12 rounded-full border-2 border-cyan-500/50 flex items-center justify-center text-cyan-400 hover:bg-cyan-500/10 transition-all"
            >
              {social[0]}
            </motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

// ============================================================
// MAIN PAGE COMPONENT
// ============================================================

export default function PortfolioPage() {
  return (
    <div className="bg-[#0B0F1A] text-gray-100 overflow-hidden">
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </div>
  );
}
