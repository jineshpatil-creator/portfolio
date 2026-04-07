import { motion } from 'framer-motion';
import { useState } from 'react';

export default function ContactSection() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setFormData({ name: '', email: '', message: '' });
      setSubmitted(false);
    }, 3000);
  };

  const socialLogins = [
    { name: 'GitHub', icon: '🐙', color: '#ffffff', bgColor: 'rgba(255, 255, 255, 0.1)' },
    { name: 'LinkedIn', icon: '💼', color: '#0A66C2', bgColor: 'rgba(10, 102, 194, 0.1)' },
    { name: 'Google', icon: '🔍', color: '#EA4335', bgColor: 'rgba(234, 67, 53, 0.1)' },
    { name: 'Twitter', icon: '𝕏', color: '#000000', bgColor: 'rgba(0, 0, 0, 0.1)' }
  ];

  return (
    <section id="contact" style={{
      minHeight: '100vh',
      background: '#0B0F1A',
      padding: '80px 20px',
      paddingTop: '120px',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background Glow */}
      <div style={{
        position: 'absolute',
        width: '600px',
        height: '600px',
        background: 'radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 70%)',
        borderRadius: '50%',
        bottom: '-200px',
        right: '-200px',
        filter: 'blur(80px)',
        pointerEvents: 'none'
      }} />

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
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
            marginBottom: '60px'
          }}
        >
          <h2 style={{
            fontSize: 'clamp(2.5rem, 6vw, 3.5rem)',
            fontWeight: 900,
            color: '#ffffff',
            marginBottom: '20px'
          }}>
            Let's Connect
          </h2>
          <p style={{
            fontSize: '1.1rem',
            color: '#9ca3af',
            marginBottom: '10px'
          }}>
            Have an interesting challenge? Let's discuss automation strategies
          </p>
          <p style={{
            fontSize: '0.95rem',
            color: '#6b7280'
          }}>
            I'm always open to meaningful conversations
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '60px',
          alignItems: 'center',
          '@media (max-width: 768px)': {
            gridTemplateColumns: '1fr',
            gap: '40px'
          }
        }} className="contact-grid">
          {/* Left: Social Signup */}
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
            <div>
              <h3 style={{
                fontSize: '1.4rem',
                fontWeight: 700,
                color: '#ffffff',
                marginBottom: '16px'
              }}>
                Quick Connect
              </h3>
              <p style={{
                fontSize: '0.95rem',
                color: '#d1d5db',
                lineHeight: '1.6'
              }}>
                Sign up with your preferred platform to get instant access
              </p>
            </div>

            {/* Social Login Buttons */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              {socialLogins.map((social, idx) => (
                <motion.button
                  key={idx}
                  whileHover={{ scale: 1.05, x: 5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.1, duration: 0.5 }}
                  viewport={{ once: true }}
                  style={{
                    padding: '14px 20px',
                    background: social.bgColor,
                    border: `2px solid ${social.color}33`,
                    borderRadius: '10px',
                    color: social.color,
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    transition: 'all 0.3s ease',
                    fontFamily: 'inherit'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = social.bgColor;
                    e.target.style.boxShadow = `0 0 20px ${social.color}40`;
                    e.target.style.borderColor = social.color;
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = social.bgColor;
                    e.target.style.boxShadow = 'none';
                    e.target.style.borderColor = `${social.color}33`;
                  }}
                >
                  <span style={{ fontSize: '1.2rem' }}>{social.icon}</span>
                  <span>Continue with {social.name}</span>
                </motion.button>
              ))}
            </div>

            {/* Divider */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              margin: '20px 0'
            }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(124, 58, 237, 0.2)' }} />
              <span style={{ color: '#9ca3af', fontSize: '0.85rem' }}>OR</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(124, 58, 237, 0.2)' }} />
            </div>

            {/* Benefits */}
            <div style={{
              padding: '20px',
              background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.1), rgba(6, 182, 212, 0.1))',
              border: '1px solid rgba(124, 58, 237, 0.3)',
              borderRadius: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <h4 style={{
                color: '#ffffff',
                fontSize: '0.95rem',
                fontWeight: 600,
                marginBottom: '8px'
              }}>
                Why connect with me?
              </h4>
              {['Get QA insights & best practices', 'Network with automation experts', 'Exclusive testing frameworks'].map((benefit, idx) => (
                <div key={idx} style={{
                  display: 'flex',
                  gap: '8px',
                  alignItems: 'center',
                  color: '#d1d5db',
                  fontSize: '0.9rem'
                }}>
                  <span style={{ color: '#06B6D4' }}>✓</span>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{
              padding: '40px',
              background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.15), rgba(6, 182, 212, 0.15))',
              border: '2px solid rgba(124, 58, 237, 0.4)',
              borderRadius: '16px',
              backdropFilter: 'blur(20px)',
              boxShadow: '0 8px 32px rgba(124, 58, 237, 0.2)'
            }}
          >
            <h3 style={{
              fontSize: '1.4rem',
              fontWeight: 700,
              color: '#ffffff',
              marginBottom: '24px'
            }}>
              Send a Message
            </h3>

            <form onSubmit={handleSubmit} style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px'
            }}>
              {/* Name Input */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(11, 15, 26, 0.6)',
                    color: '#E5E7EB',
                    border: '2px solid rgba(124, 58, 237, 0.4)',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(124, 58, 237, 0.8)';
                    e.target.style.boxShadow = '0 0 20px rgba(124, 58, 237, 0.3)';
                    e.target.style.background = 'rgba(11, 15, 26, 0.8)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(124, 58, 237, 0.4)';
                    e.target.style.boxShadow = 'none';
                    e.target.style.background = 'rgba(11, 15, 26, 0.6)';
                  }}
                />
              </motion.div>

              {/* Email Input */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(11, 15, 26, 0.6)',
                    color: '#E5E7EB',
                    border: '2px solid rgba(6, 182, 212, 0.4)',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(6, 182, 212, 0.8)';
                    e.target.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.3)';
                    e.target.style.background = 'rgba(11, 15, 26, 0.8)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(6, 182, 212, 0.4)';
                    e.target.style.boxShadow = 'none';
                    e.target.style.background = 'rgba(11, 15, 26, 0.6)';
                  }}
                />
              </motion.div>

              {/* Message Input */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                <textarea
                  name="message"
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  style={{
                    width: '100%',
                    padding: '14px 16px',
                    background: 'rgba(11, 15, 26, 0.6)',
                    color: '#E5E7EB',
                    border: '2px solid rgba(124, 58, 237, 0.4)',
                    borderRadius: '10px',
                    fontSize: '1rem',
                    fontFamily: 'inherit',
                    resize: 'none',
                    transition: 'all 0.3s ease',
                    boxSizing: 'border-box'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(124, 58, 237, 0.8)';
                    e.target.style.boxShadow = '0 0 20px rgba(124, 58, 237, 0.3)';
                    e.target.style.background = 'rgba(11, 15, 26, 0.8)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(124, 58, 237, 0.4)';
                    e.target.style.boxShadow = 'none';
                    e.target.style.background = 'rgba(11, 15, 26, 0.6)';
                  }}
                />
              </motion.div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 0 50px rgba(124, 58, 237, 0.8)' }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={submitted}
                style={{
                  padding: '14px 28px',
                  background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
                  color: '#ffffff',
                  fontWeight: 600,
                  border: 'none',
                  borderRadius: '10px',
                  cursor: submitted ? 'not-allowed' : 'pointer',
                  fontSize: '1rem',
                  transition: 'all 0.3s ease',
                  fontFamily: 'inherit',
                  opacity: submitted ? 0.7 : 1
                }}
              >
                {submitted ? '✓ Message Sent!' : 'Send Message'}
              </motion.button>

              {submitted && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{
                    textAlign: 'center',
                    color: '#06B6D4',
                    fontWeight: 600,
                    fontSize: '0.95rem'
                  }}
                >
                  Thanks! I'll get back to you soon 🚀
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>

        {/* Footer Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          viewport={{ once: true }}
          style={{
            marginTop: '80px',
            paddingTop: '40px',
            borderTop: '1px solid rgba(124, 58, 237, 0.2)',
            textAlign: 'center'
          }}
        >
          <p style={{
            color: '#9ca3af',
            marginBottom: '20px',
            fontSize: '0.95rem'
          }}>
            Or connect with me on social media
          </p>
          <div style={{
            display: 'flex',
            gap: '16px',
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
                whileHover={{
                  scale: 1.2,
                  boxShadow: '0 0 30px rgba(6, 182, 212, 0.8)'
                }}
                style={{
                  width: '50px',
                  height: '50px',
                  borderRadius: '50%',
                  border: '2px solid rgba(6, 182, 212, 0.5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer',
                  background: 'transparent'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = 'rgba(6, 182, 212, 0.1)';
                  e.target.style.borderColor = '#06B6D4';
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = 'transparent';
                  e.target.style.borderColor = 'rgba(6, 182, 212, 0.5)';
                }}
              >
                {social.icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
