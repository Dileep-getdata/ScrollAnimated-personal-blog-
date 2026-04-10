import React, { useState, useEffect } from 'react';
import ScrollCanvas from './components/ScrollCanvas';
import ProfileOverlay from './components/ProfileOverlay';
import PersonalGallery from './components/PersonalGallery';

function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      let totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScrollHeight == 0) return;
      let currentScroll = window.scrollY / totalScrollHeight;
      setScrollProgress(currentScroll);
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div style={{ minHeight: '600vh', position: 'relative' }}>
      <ScrollCanvas scrollProgress={scrollProgress} />
      <PersonalGallery scrollProgress={scrollProgress} />
      <ProfileOverlay scrollProgress={scrollProgress} />

    </div>
  )
}

export default App;
