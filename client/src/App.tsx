import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Nav from './components/Nav';
import CommandPalette from './components/CommandPalette';
import ProjectDrawer from './components/ProjectDrawer';
import ResumeModal from './components/ResumeModal';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Experience from './pages/Experience';
import Stack from './pages/Stack';
import Certificates from './pages/Certificates';
import Contacts from './pages/Contacts';
import Footer from './pages/Footer';
import { ProjectProps } from './assets/constants/projects';

function MainHome() {
  const [selectedProject, setSelectedProject] = useState<ProjectProps | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Nav onOpenPalette={() => setIsPaletteOpen(true)} />

      <main>
        <Home
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenPalette={() => setIsPaletteOpen(true)}
        />
        <Projects onSelectProject={setSelectedProject} />
        <Experience />
        <Stack />
        <Certificates />
        <Contacts onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      <Footer onOpenPalette={() => setIsPaletteOpen(true)} />

      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      <CommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSelectProject={(project) => setSelectedProject(project)}
        onOpenResume={() => setIsResumeOpen(true)}
      />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainHome />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </MotionConfig>
  );
}
