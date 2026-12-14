import {useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {CvModal} from './components/CvModal';
import {EducationSection} from './components/EducationSection';
import {ExperienceSection} from './components/ExperienceSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ProjectsSection} from './components/ProjectsSection';
import {SkillsSection} from './components/SkillsSection';

type ThemeMode = 'light' | 'dark';

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  const stored = window.localStorage.getItem('portfolio-theme');
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [cvAvailable, setCvAvailable] = useState(false);
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    let active = true;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then(async (data: {cvAvailable?: boolean} | null) => {
        if (!active) return;
        if (data && typeof data.cvAvailable === 'boolean') {
          setCvAvailable(data.cvAvailable);
          return;
        }
        const pdfRes = await fetch('/cv-diamantino-gaspar.pdf', {
          method: 'HEAD',
        });
        const contentType = pdfRes.headers.get('content-type') || '';
        if (active && pdfRes.ok && contentType.includes('pdf')) {
          setCvAvailable(true);
        }
      })
      .catch(() => {
        // Keep cvAvailable false and serve interactive printable CV modal
      });
    return () => {
      active = false;
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleRequestProjectDemo = (_projectTitle: string) => {
    const contactEl = document.getElementById('contactos');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 transition-colors duration-200 dark:bg-[#071121] dark:text-slate-100">
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-blue-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Saltar para o conteúdo principal
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenCvModal={() => setCvModalOpen(true)}
      />

      <main id="conteudo-principal">
        <HeroSection
          theme={theme}
          onToggleTheme={toggleTheme}
          cvAvailable={cvAvailable}
          onOpenCvModal={() => setCvModalOpen(true)}
        />
        <AboutSection />
        <EducationSection />
        <ExperienceSection />
        <ProjectsSection onRequestProjectDemo={handleRequestProjectDemo} />
        <SkillsSection />
        <ContactSection />
      </main>

      <Footer theme={theme} onToggleTheme={toggleTheme} />

      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
