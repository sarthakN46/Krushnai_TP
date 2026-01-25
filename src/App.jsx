import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GooeyNav from './components/GooeyNav';
import Hero from './components/Hero';
import Activities from './components/Activities';
import Pricing from './components/Pricing';
import InfoMap from './components/InfoMap';
import Footer from './components/Footer';
import logo from './assets/logo.png';

function App() {
  const [theme, setTheme] = useState('dark');
  const [showLogo, setShowLogo] = useState(true);

  // Toggle Theme
  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // Apply Theme Class
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  // Scroll Listener for Logo Visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowLogo(false);
      } else {
        setShowLogo(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Activities', href: '#activities' },
    { label: 'Packages', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
    { label: 'Book Now', href: '#pricing' }
  ];

  return (
    <div className="min-h-screen transition-colors duration-300">
      {/* Navigation Header */}
      <div className="fixed top-0 left-0 right-0 z-50 px-6 py-5 flex items-start justify-center pointer-events-none">
        {/* Logo - Top Left */}
        <AnimatePresence>
          {showLogo && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="absolute left-6 top-5 pointer-events-auto"
            >
              <a href="#home" className="block">
                <img
                  src={logo}
                  alt="Krushnai Trampoline Park"
                  className="h-32 w-auto object-contain hover:opacity-90 transition-opacity"
                />
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Navigation - Centered */}
        <div className="pointer-events-auto mt-2 flex items-center gap-4">
          <GooeyNav items={navItems} />

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 shadow-lg hover:bg-white/20 transition-all text-xl"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
      <Hero theme={theme} />
      <Activities />
      <Pricing />
      <InfoMap />
      <Footer />
    </div>
  );
}

export default App;
