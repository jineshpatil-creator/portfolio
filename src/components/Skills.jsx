import { motion } from "framer-motion";
import { containerVariants, childVariants } from "../ANIMATIONS_LIBRARY";

const skills = [
  "Playwright",
  "Selenium",
  "Cypress",
  "API Testing",
  "Postman",
  "PyTest",
  "CI/CD",
  "GitHub Actions",
  "Jenkins",
  "SQL",
  "Power BI",
  "Automation Frameworks"
];

export default function Skills() {
  return (
    <section className="skills">
      <h2>Skills & Expertise</h2>

      <motion.div
        className="skills-grid"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className="skill-card"
            variants={childVariants}
            whileHover={{
              scale: 1.1,
              boxShadow: "0 0 25px rgba(0,240,255,0.6)"
            }}
          >
            {skill}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
