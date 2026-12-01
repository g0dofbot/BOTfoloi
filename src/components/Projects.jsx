import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Code, ExternalLink, X } from 'lucide-react';
import PixelSprite from './PixelSprite';
import { projects } from '../data/projects';

const STEP = 360 / projects.length;
const RADIUS = 500;
const DRAG_SENSITIVITY = 0.28;
const DRAG_THRESHOLD = 6;
const FLING_MS = 120;
const MAX_FLING = STEP * 1.5;

const shortestRotationTo = (current, index) => {
  const base = -index * STEP;
  const laps = Math.round((current - base) / 360);
  return base + laps * 360;
};

export default function Projects({ openId, setOpenId }) {
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const drag = useRef(null);
  const velocity = useRef(0);
  const lastMoveAt = useRef(0);
  const suppressClick = useRef(false);
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const closeRef = useRef(null);
  const lastFocus = useRef(null);
  const [isCompact, setIsCompact] = useState(false);

  // below 900px the ring flattens into a scroll strip, so every card is reachable
  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)');
    const sync = () => setIsCompact(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  const count = projects.length;
  const activeIndex = ((Math.round(-rotation / STEP) % count) + count) % count;
  const activeProject = projects.find((project) => project.id === openId) || null;

  const goTo = (index) => setRotation((current) => shortestRotationTo(current, ((index % count) + count) % count));
  const step = (direction) => setRotation((current) => current - direction * STEP);

  const setTilt = (value) => {
    ringRef.current?.style.setProperty('--tilt', `${value}deg`);
  };

  const endDrag = () => {
    const state = drag.current;
    drag.current = null;
    setDragging(false);
    setTilt(0);
    if (!state) return;

    // project the drag velocity forward so a flick glides on before it settles
    const fling = Math.max(Math.min(velocity.current * FLING_MS, MAX_FLING), -MAX_FLING);
    velocity.current = 0;
    setRotation((current) => {
      const projected = current + fling;
      return Math.round(projected / STEP) * STEP;
    });
  };

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      }
    };
    const node = stageRef.current;
    node?.addEventListener('keydown', onKeyDown);
    return () => node?.removeEventListener('keydown', onKeyDown);
  }, []);

  // case-study dialog: lock the page, move focus in, restore it on close
  useEffect(() => {
    if (!openId) return undefined;

    lastFocus.current = document.activeElement;
    document.body.classList.add('scroll-locked');
    closeRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setOpenId(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('scroll-locked');
      lastFocus.current?.focus?.();
    };
  }, [openId, setOpenId]);

  const onPointerDown = (event) => {
    drag.current = { x: event.clientX, dx: 0, id: event.pointerId, captured: false };
    velocity.current = 0;
    lastMoveAt.current = 0;
    suppressClick.current = false;
    setDragging(true);
  };

  const onPointerMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt(((event.clientY - rect.top) / rect.height - 0.5) * -5);

    if (!drag.current) return;
    const dx = event.clientX - drag.current.x;
    drag.current.dx = dx;
    if (Math.abs(dx) > DRAG_THRESHOLD) {
      suppressClick.current = true;
      // capture only once the gesture is a real drag, so plain clicks keep their
      // own target and the buttons inside a card still receive the click
      if (!drag.current.captured) {
        drag.current.captured = true;
        stageRef.current?.setPointerCapture?.(drag.current.id);
      }
    }

    const delta = (event.movementX || 0) * DRAG_SENSITIVITY;
    const now = performance.now();
    const dt = Math.max(now - (lastMoveAt.current || now - 16), 1);
    lastMoveAt.current = now;
    // degrees per millisecond, smoothed so a single jittery frame cannot dominate
    velocity.current = velocity.current * 0.5 + (delta / dt) * 0.5;
    setRotation((current) => current + delta);
  };

  const onPointerUp = () => endDrag();
  const onPointerLeave = () => {
    if (!drag.current?.captured) endDrag();
  };

  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <div className="sec-head reveal" data-jp="制作">
          <span className="sec-index">01</span>
          <h2 className="sec-title">Projects</h2>
          <span className="sec-rule" />
          <span className="meta is-pop" key={activeIndex}>
            {String(activeIndex + 1).padStart(2, '0')}/{String(count).padStart(2, '0')}
          </span>
        </div>

        <div className="carousel reveal" style={{ '--d': '120ms' }}>
          <div
            ref={stageRef}
            className={`stage${dragging ? ' is-dragging' : ''}`}
            tabIndex={0}
            role="group"
            aria-roledescription="carousel"
            aria-label="Project carousel. Use arrow keys or drag to browse."
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onPointerLeave={onPointerLeave}
          >
            <div
              ref={ringRef}
              className={`ring${dragging ? ' no-transition' : ''}`}
              style={{ transform: `rotateX(var(--tilt, 0deg)) rotateY(${rotation}deg)` }}
            >
              {projects.map((project, index) => {
                const angle = ((((rotation + index * STEP) % 360) + 540) % 360) - 180;
                const distance = Math.abs(angle);
                const isFront = distance < STEP / 2;
                const turnedAway = distance > 90;
                const distant = distance > 115;
                const fade = Math.min(distance / 110, 1);

                return (
                  <article
                    key={project.id}
                    className={`card3d${isFront ? ' is-front' : ''}`}
                    inert={!isCompact && turnedAway}
                    style={{
                      transform: `rotateY(${index * STEP}deg) translateZ(${RADIUS}px)`,
                      opacity: isCompact ? undefined : distant ? 0 : 1 - fade * 0.55,
                      filter: isCompact ? undefined : `brightness(${1 - fade * 0.28})`,

                      pointerEvents: !isCompact && distant ? 'none' : 'auto',
                    }}
                    aria-hidden={!isCompact && distant}
                    onClick={() => {
                      if (suppressClick.current) return;
                      if (!isFront) goTo(index);
                    }}
                  >
                    <div className="card-top">
                      <div className="card-icon">
                        <PixelSprite name={project.sprite} size={36} />
                      </div>
                      <span className="card-num">{String(index + 1).padStart(2, '0')}</span>
                    </div>

                    <div className="card-body">
                      <h3>{project.title}</h3>
                      <span className="card-meta">
                        {project.dates} · {project.status}
                      </span>

                      <p className="desc">{project.desc}</p>

                      <div className="tags">
                        {project.tech.map((t) => (
                          <span className="tag" key={t}>
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="card-actions">
                        <button
                          type="button"
                          className="btn btn-sm btn-primary"
                          onClick={(event) => {
                            event.stopPropagation();
                            setOpenId(project.id);
                          }}
                        >
                          Case study
                        </button>
                        {project.repo && (
                          <a
                            className="btn btn-sm"
                            href={project.repo}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <Code size={13} /> Code
                          </a>
                        )}
                        {project.demoLink && (
                          <a
                            className="btn btn-sm"
                            href={project.demoLink}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(event) => event.stopPropagation()}
                          >
                            <ExternalLink size={13} /> Demo
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          <div className="carousel-controls">
            <button type="button" className="arrow" onClick={() => step(-1)} aria-label="Previous project">
              <ChevronLeft size={20} />
            </button>
            <div className="dots">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  className={`dot${index === activeIndex ? ' is-active' : ''}`}
                  onClick={() => goTo(index)}
                  aria-label={`Show ${project.title}`}
                  aria-current={index === activeIndex}
                />
              ))}
            </div>
            <button type="button" className="arrow" onClick={() => step(1)} aria-label="Next project">
              <ChevronRight size={20} />
            </button>
          </div>

          <p className="hint">Drag · ← → · click a card · open a case study</p>
          <p className="sr-only" aria-live="polite">
            {projects[activeIndex].title}
          </p>
        </div>
      </div>

      {/* portalled so the fixed nav can never paint above the dialog */}
      {activeProject &&
        createPortal(
          <div className="cs-overlay" onClick={() => setOpenId(null)}>
          <div
            className="cs-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cs-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="cs-head">
              <div>
                <span className="cs-kicker">
                  {activeProject.dates} · {activeProject.status}
                </span>
                <h3 id="cs-title">{activeProject.title}</h3>
              </div>
              <button
                type="button"
                ref={closeRef}
                className="cs-close"
                onClick={() => setOpenId(null)}
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            <p className="cs-pitch">{activeProject.pitch}</p>

            {activeProject.caseStudy && (
              <div className="cs-grid">
                <section>
                  <h4>Problem</h4>
                  <p>{activeProject.caseStudy.problem}</p>
                </section>
                <section>
                  <h4>Solution</h4>
                  <p>{activeProject.caseStudy.solution}</p>
                </section>
                <section>
                  <h4>Impact</h4>
                  <p>{activeProject.caseStudy.impact}</p>
                </section>
              </div>
            )}

            <h4 className="cs-sub">What I built</h4>
            <ul className="cs-list">
              {activeProject.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>

            <div className="tags cs-tags">
              {activeProject.tech.map((t) => (
                <span className="tag" key={t}>
                  {t}
                </span>
              ))}
            </div>

            {activeProject.confidentiality && <p className="cs-note">{activeProject.confidentiality}</p>}

            {activeProject.repo && (
              <div className="card-actions">
                <a className="btn btn-sm" href={activeProject.repo} target="_blank" rel="noreferrer">
                  <Code size={13} /> View code
                </a>
              </div>
            )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
