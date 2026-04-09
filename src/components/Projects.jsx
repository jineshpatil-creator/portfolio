import { motion } from "framer-motion";
import { containerVariants, childVariants } from "../ANIMATIONS_LIBRARY";

export default function Projects() {
  return (
    <section className="projects">
      <h2>Featured Work</h2>

      <motion.div
        className="grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <motion.div
          className="card"
          variants={childVariants}
          whileHover={{
            y: -10,
            scale: 1.03,
            boxShadow: "0 20px 40px rgba(124,58,237,0.4)"
          }}
        >
          <h3>Playwright Framework</h3>
          <p>End-to-end automation system</p>
          <span>Playwright • CI/CD • AWS</span>
        </motion.div>

        <motion.div
          className="card"
          variants={childVariants}
          whileHover={{
            y: -10,
            scale: 1.03,
            boxShadow: "0 20px 40px rgba(124,58,237,0.4)"
          }}
        >
          <h3>API Testing</h3>
          <p>Automation using PyTest</p>
          <span>Python • PyTest • Postman</span>
        </motion.div>

        <motion.div
          className="card"
          variants={childVariants}
          whileHover={{
            y: -10,
            scale: 1.03,
            boxShadow: "0 20px 40px rgba(124,58,237,0.4)"
          }}
        >
          <h3>Performance Testing</h3>
          <p>Load testing with JMeter</p>
          <span>JMeter • Reports</span>
        </motion.div>
      </motion.div>
    </section>
  );
}
