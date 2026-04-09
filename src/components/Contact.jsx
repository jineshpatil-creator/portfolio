import { motion } from "framer-motion";
import { fadeInUp } from "../ANIMATIONS_LIBRARY";

export default function Contact() {
  return (
    <motion.section className="contact" {...fadeInUp}>
      <h2>Contact</h2>
      <p>jineshpatil999@gmail.com</p>
    </motion.section>
  );
}
