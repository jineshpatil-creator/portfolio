import { motion } from "framer-motion";
import { fadeInUp } from "../ANIMATIONS_LIBRARY";

const timelineData = [
  {
    year: "2025",
    title: "QA Automation Engineer",
    desc: "Built Playwright automation framework with CI/CD"
  },
  {
    year: "2024",
    title: "QA Analyst",
    desc: "Handled API testing and automation"
  },
  {
    year: "2023",
    title: "Manual Tester",
    desc: "Worked on functional & regression testing"
  }
];

export default function Timeline() {
  return (
    <section className="timeline">
      <h2>Experience</h2>

      <div className="timeline-container">
        {timelineData.map((item, index) => (
          <motion.div
            key={index}
            className="timeline-item"
            {...fadeInUp}
          >
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <h3>{item.year}</h3>
              <h4>{item.title}</h4>
              <p>{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
