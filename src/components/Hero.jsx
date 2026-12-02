import { lazy, Suspense, useRef, useState } from 'react';
import PixelSprite from './PixelSprite';
import { projects } from '../data/projects';

const PanelScene = lazy(() => import('./PanelScene'));

const stats = [
  { dot: 'var(--teal)', label: 'LOCATION', value: 'India · Open to remote' },
  { dot: 'var(--red)', label: 'DEGREE', value: 'B.Tech CSE, VIT · 8.47 CGPA' },
  { dot: 'var(--gold)', label: 'FOCUS', value: 'Agentic AI · Backend' },
  { dot: 'var(--blue)', label: 'RATING', value: 'Codeforces 1286 · Pupil' },
];

const name = ['Abhinav', 'Vashishtha'];

export default function Hero({ setIsBotOpen, onOpenProject }) {
  const heroRef = useRef(null);
  const clearTimer = useRef(0);
  const [hoverId, setHoverId] = useState(null);
  const [flipId, setFlipId] = useState(null);
  const [resumeState, setResumeState] = useState('idle');

  // pointer position drives the spotlight and the scene's parallax
  const handlePointerMove = (event) => {
    const node = heroRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--mx', String(((event.clientX - rect.left) / rect.width) * 100));
    node.style.setProperty('--my', String(((event.clientY - rect.top) / rect.height) * 100));
  };

  // a short grace period lets the pointer travel from a sheet to the caption bar
  const handleHover = (id) => {
    window.clearTimeout(clearTimer.current);
    if (id) {
      setHoverId(id);
      return;
    }
    clearTimer.current = window.setTimeout(() => setHoverId(null), 320);
  };

  // resume.pdf is uploaded later; probe it so the button never lands on a 404
  const handleResume = async (event) => {
    event.preventDefault();
    setResumeState('checking');
    try {
      const res = await fetch('/resume.pdf', { method: 'HEAD', cache: 'no-store' });
      const type = res.headers.get('content-type') || '';
      if (res.ok && type.includes('pdf')) {
        const link = document.createElement('a');
        link.href = '/resume.pdf';
        link.download = 'Abhinav-Vashishtha-Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        setResumeState('idle');
        return;
      }
    } catch {
      // offline or blocked — fall through to the notice
    }
    setResumeState('missing');
  };

  const activeId = hoverId || flipId;
  const activeIndex = projects.findIndex((project) => project.id === activeId);
  const active = activeIndex === -1 ? null : projects[activeIndex];
  const isFlipped = Boolean(flipId) && flipId === activeId;

  return (
    <section id="top" className="hero" ref={heroRef} onPointerMove={handlePointerMove}>
      <div className="wrap hero-grid">
        <div>
          <span className="eyebrow reveal">
            <span className="chip-dot" style={{ background: 'var(--teal)' }} />
            India · open to remote roles
          </span>

          <h1 className="hero-title" aria-label="Abhinav Vashishtha">
            {name.map((word, wordIndex) => (
              <span
                key={word}
                className={`line${wordIndex === 1 ? ' name-accent' : ''}`}
                aria-hidden="true"
              >
                {Array.from(word).map((char, charIndex) => (
                  <span className="ch" key={`${char}-${charIndex}`} style={{ '--i': wordIndex * 8 + charIndex }}>
                    <span className="ch-in">{char}</span>
                  </span>
                ))}
              </span>
            ))}
          </h1>

          <p className="hero-role reveal" style={{ '--d': '260ms' }}>
            AI &amp; Backend Engineer · Recent CSE Graduate
          </p>

          <p className="hero-sub reveal" style={{ '--d': '320ms' }}>
            I build agentic AI systems, production automation pipelines, and reliable backend services.
          </p>

          <p className="hero-desc reveal" style={{ '--d': '380ms' }}>
            Recent B.Tech Computer Science graduate from VIT with hands-on experience building AI
            automation pipelines, multi-agent research systems, and full-stack backend services.
            Currently working on AI evaluation and document-processing improvements for a client, and
            previously built a production video localization and QA pipeline for an enterprise client.
          </p>

          <div className="hero-actions reveal" style={{ '--d': '460ms' }}>
            <a className="btn btn-primary" href="#projects">
              View Projects
            </a>
            <a
              className="btn"
              href="/resume.pdf"
              download
              onClick={handleResume}
              aria-busy={resumeState === 'checking'}
            >
              Download Resume
            </a>
            <a className="btn" href="#contact">
              Contact
            </a>
            <button type="button" className="btn btn-ghost" onClick={() => setIsBotOpen(true)}>
              Ask the bot
            </button>
          </div>

          {resumeState === 'missing' && (
            <p className="hero-note" role="status">
              resume.pdf isn't uploaded yet — <a href="#contact">email me</a> and I'll send it over.
            </p>
          )}
        </div>

        <div className="hero-visual reveal" style={{ '--d': '300ms' }}>
          <div className="hero-stage">
            <Suspense fallback={<div className="hero-stage-fallback" aria-hidden="true" />}>
              <PanelScene projects={projects} onHover={handleHover} onFlip={setFlipId} />
            </Suspense>
          </div>

          <div
            className={`hero-plate-tag${active ? ' is-live' : ''}`}
            onPointerEnter={() => window.clearTimeout(clearTimer.current)}
            onPointerLeave={() => handleHover(null)}
          >
            {active ? (
              <>
                <span className="plate-count">
                  {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
                <b>{active.title}</b>
                <span className="plate-date">{active.dates}</span>
                <button
                  type="button"
                  className="plate-link"
                  onClick={() => onOpenProject?.(active.id)}
                >
                  {isFlipped ? 'open case study' : 'case study'}
                </button>
              </>
            ) : (
              <span>fig. 01 — collected works · hover a sheet</span>
            )}
          </div>

          <aside className="sys-window hero-readout">
            <div className="sys-head">
              <span>character file</span>
              <b>AV-01</b>
            </div>
            <div className="stat-list">
              {stats.map((s) => (
                <div className="stat-row" key={s.value}>
                  <span className="chip-dot" style={{ background: s.dot }} />
                  <span className="dim">{s.label}</span>
                  <span>{s.value}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>

      <PixelSprite name="star" size={26} className="hero-sprite star-a" />
      <PixelSprite name="star" size={18} className="hero-sprite star-b" />
    </section>
  );
}
