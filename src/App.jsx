import GooeyNav from './components/GooeyNav';
import Hero from './components/Hero';
import Activities from './components/Activities';
import Pricing from './components/Pricing';
import InfoMap from './components/InfoMap';
import Footer from './components/Footer';
import logo from './assets/logo.png';

function App() {
  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'Activities', href: '#activities' },
    { label: 'Packages', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
    { label: 'Book Now', href: '#pricing' }
  ];

  return (
    <div className="font-sans antialiased text-slate-50 bg-slate-950 min-h-screen">
      {/* Navigation Header */}
      <div className="fixed top-0 left-0 right-0 z-50 px-6 py-5 flex items-start justify-center pointer-events-none">
        {/* Logo - Top Left */}
        <div className="absolute left-6 top-5 pointer-events-auto">
          {/* Replace this text/h1 with your <img> tag when you have the file */}
          <a href="#home" className="block">
            <img
              src={logo}
              alt="Krushnai Trampoline Park"
              className="h-32 w-auto object-contain hover:opacity-90 transition-opacity"
            />
          </a>
        </div>

        {/* Navigation - Centered */}
        <div className="pointer-events-auto mt-2">
          <GooeyNav items={navItems} />
        </div>
      </div>
      <Hero />
      <Activities />
      <Pricing />
      <InfoMap />
      <Footer />
    </div>
  );
}

export default App;
