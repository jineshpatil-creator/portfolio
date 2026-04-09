import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Contact from "./components/Contact";
import Cursor from "./Cursor";

export default function App() {
  return (
    <>
      <Cursor />
      <div className="bg-blur"></div>

      <Navbar />
      <Hero />
      <Skills />
      <Projects />
      <Timeline />
      <Contact />
    </>
  );
}