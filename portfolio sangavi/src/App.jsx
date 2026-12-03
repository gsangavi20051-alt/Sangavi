import { useCallback, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import Toast from './components/Toast';
import About from './sections/About';
import Achievements from './sections/Achievements';
import Contact from './sections/Contact';
import { Certifications, Education } from './sections/EducationAndCertifications';
import Experience from './sections/Experience';
import Footer from './sections/Footer';
import Hero from './sections/Hero';
import Projects from './sections/Projects';
import Research from './sections/Research';
import Skills from './sections/Skills';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const handleConfigurableClick = useCallback((message) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(''), 4800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  return (
    <>
      <Navbar />

      <main>
        <Hero onConfigurableClick={handleConfigurableClick} />
        <About />
        <Skills />
        <Projects
          onOpenProject={setSelectedProject}
        />
        <Research onConfigurableClick={handleConfigurableClick} />
        <Experience />
        <Achievements />
        <Education />
        <Certifications />
        <Contact onConfigurableClick={handleConfigurableClick} />
      </main>

      <Footer onConfigurableClick={handleConfigurableClick} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage('')} />
    </>
  );
}
