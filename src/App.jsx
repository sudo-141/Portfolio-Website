import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import Home from './Home';
import Work from './Work';
import Tech from './Tech';
import Contact from './Contact';
import Education from './Education';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' // Could use 'smooth' if desired, but 'instant' prevents flashing old scroll position
    });
  }, [pathname]);

  return null;
};

const App = () => {
  return (
    <>
      <div className="fixed top-0 left-0 w-full h-full -z-50 overflow-hidden bg-black pointer-events-none">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover opacity-60"
        >
          <source src="/ambient%20side.mp4" type="video/mp4" />
        </video>
      </div>
      <Router>
        <ScrollToTop />
        <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home.html" element={<Home />} /> {/* Fallback for legacy links */}
        <Route path="/work" element={<Work />} />
        <Route path="/work.html" element={<Work />} />
        <Route path="/tech" element={<Tech />} />
        <Route path="/tech.html" element={<Tech />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact.html" element={<Contact />} />
        <Route path="/education" element={<Education />} />
        <Route path="/education.html" element={<Education />} />
      </Routes>
    </Router>
    </>
  );
};

export default App;
