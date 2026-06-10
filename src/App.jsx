import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CaseStudies from './components/CaseStudies';
import Experience from './components/Experience';
import Education from './components/Education';
import BotAnchor from './components/BotAnchor';
import MangaToggle from './components/MangaToggle';
import './styles/MangaLayout.css';

function App() {
  const [isManga, setIsManga] = useState(true);
  const [isBotOpen, setIsBotOpen] = useState(false);

  useEffect(() => {
    if (isManga) {
      document.body.classList.add('manga-mode');
    } else {
      document.body.classList.remove('manga-mode');
    }
  }, [isManga]);

  return (
    <>
      <Navbar />
      <Hero setIsBotOpen={setIsBotOpen} />
      <CaseStudies isManga={isManga} />
      <Experience />
      <Education />
      <BotAnchor isOpen={isBotOpen} setIsOpen={setIsBotOpen} />
      <MangaToggle isManga={isManga} setIsManga={setIsManga} />
    </>
  );
}

export default App;
