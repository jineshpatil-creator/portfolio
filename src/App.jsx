import './index.css'
import './App.css'
import Navbar from './Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ExperienceSection from './components/ExperienceSection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'
import BackgroundParticles from './components/BackgroundParticles'
import CursorGlow from './components/CursorGlow'

export default function App() {
  return (
    <div className="bg-[#0B0F1A] text-white overflow-x-hidden">
      <BackgroundParticles />
      <CursorGlow />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
      <Footer />
    </div>
  )
} import BackgroundParticles from './components/BackgroundParticles';
import AIAssistant from './components/AIAssistant';

function App() {
  return (
    <>
      <BackgroundParticles />
      <AIAssistant />
    </>
  );
}

export default App;