
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Home from './pages/Home';
import Presentation from './pages/Presentation';
import ServicesPage from './pages/ServicesPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import StoryPage from './pages/StoryPage';
import StatsPage from './pages/StatsPage';
import GeminiDesignAdvisor from './components/GeminiDesignAdvisor';

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-mhj-beige w-full overflow-x-hidden">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/presentation" element={<Presentation />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/story" element={<StoryPage />} />
              <Route path="/stats" element={<StatsPage />} />
            </Routes>
          </main>
          <GeminiDesignAdvisor />
        </div>
      </Router>
    </LanguageProvider>
  );
};

export default App;
