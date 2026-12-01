import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Ticker from './components/Ticker';
import Projects from './components/Projects';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Education from './components/Education';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import BotAnchor from './components/BotAnchor';
import Ambient from './components/Ambient';
import HudRail from './components/HudRail';
import DeckRail from './components/DeckRail';
import useReveal from './hooks/useReveal';

function App() {
  const [isNight, setIsNight] = useState(false);
  const [isBotOpen, setIsBotOpen] = useState(false);
  const [openProject, setOpenProject] = useState(null);

  useReveal();

  useEffect(() => {
    document.body.classList.toggle('theme-night', isNight);
  }, [isNight]);

  return (
    <>
      <Ambient />
      <HudRail />
      <DeckRail />
      <Navbar isNight={isNight} toggleTheme={() => setIsNight((current) => !current)} />
      <main>
        <Hero setIsBotOpen={setIsBotOpen} onOpenProject={setOpenProject} />
        <Ticker />
        <Projects openId={openProject} setOpenId={setOpenProject} />
        <About />
        <Experience />
        <Skills />
        <Education />
        <Achievements />
        <Contact />
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>© 2026 Abhinav Vashishtha · India</span>
          <span>
            Built with React · Vite ·{' '}
            <a href="https://github.com/g0dofbot" target="_blank" rel="noreferrer">
              g0dofbot
            </a>
          </span>
        </div>
      </footer>

      <BotAnchor isOpen={isBotOpen} setIsOpen={setIsBotOpen} />
    </>
  );
}

export default App;
