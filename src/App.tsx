import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { TechStack } from './components/TechStack';
import { AppDetailsPage } from './pages/AppDetailsPage';
import type { ProjectCategory } from './types/portfolio';

function HomePage() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        window.setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  }, [location.hash]);

  return (
    <>
      <Hero />
      <TechStack />
      <Services onExploreService={(category) => setActiveCategory(category)} />
      <Projects
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />
      <Contact />
    </>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#050505] text-white">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/projects/:slug" element={<AppDetailsPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
