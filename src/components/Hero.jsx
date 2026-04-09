import { motion } from "framer-motion";
import { fadeInUp } from "../ANIMATIONS_LIBRARY";

export default function Hero() {
  return (
    <motion.section className="hero" {...fadeInUp}>
      <h1>Jinesh Patil</h1>
      <h2>QA Automation Engineer</h2>
      <p>
        Building scalable test automation frameworks with Playwright, API testing & CI/CD.
      </p>

      <div className="buttons">
        <button className="btn-primary">View Projects</button>
        <button className="btn-glass">Contact</button>
      </div>
    </motion.section>
  );
}
