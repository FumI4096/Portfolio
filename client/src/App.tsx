import { lazy, Suspense, useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import Nav from './components/Nav';
import PipelineInspector from './components/PipelineInspector';
import Home from './pages/Home';
import Projects from './pages/Projects';
import Contributions from './pages/Contributions';
import Experience from './pages/Experience';
import Stack from './pages/Stack';
import Certificates from './pages/Certificates';
import Contacts from './pages/Contacts';
import Footer from './pages/Footer';
import { ProjectProps } from './assets/constants/projects';

const KafkaLoggerSandbox = lazy(() => import('./components/KafkaLoggerSandbox'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const ProjectDrawer = lazy(() => import('./components/ProjectDrawer'));
const ResumeModal = lazy(() => import('./components/ResumeModal'));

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

  const scrollToSandbox = () => {
    setSelectedProject(null);
    window.setTimeout(() => {
      document.getElementById('sdk')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Nav
        onOpenPalette={() => setIsPaletteOpen(true)}
        onOpenResume={() => setIsResumeOpen(true)}
      />

      <main>
        <Home
          onOpenResume={() => setIsResumeOpen(true)}
          onOpenPalette={() => setIsPaletteOpen(true)}
        />
        <PipelineInspector />
        <Projects onSelectProject={setSelectedProject} />
        <Suspense
          fallback={
            <section id="sdk" className="border-t border-hairline py-20 sm:py-24">
              <div className="mx-auto max-w-6xl px-5 sm:px-8">
                <div className="h-[440px] animate-pulse rounded-2xl border border-hairline bg-surface" />
              </div>
            </section>
          }
        >
          <KafkaLoggerSandbox />
        </Suspense>
        <Contributions />
        <Experience />
        <Stack />
        <Certificates />
        <Contacts onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      <Footer onOpenPalette={() => setIsPaletteOpen(true)} />

      <Suspense fallback={null}>
        {selectedProject && (
          <ProjectDrawer
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            onOpenSandbox={scrollToSandbox}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {isResumeOpen && (
          <ResumeModal
            isOpen={isResumeOpen}
            onClose={() => setIsResumeOpen(false)}
          />
        )}
      </Suspense>

      <Suspense fallback={null}>
        {isPaletteOpen && (
          <CommandPalette
            isOpen={isPaletteOpen}
            onClose={() => setIsPaletteOpen(false)}
            onSelectProject={(project) => setSelectedProject(project)}
            onOpenResume={() => setIsResumeOpen(true)}
          />
        )}
      </Suspense>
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
