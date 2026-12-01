import { useEffect, useState } from 'react';

const SECTIONS = [
  { id: 'top', label: 'Hero' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function HudRail() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(0);
  const [keys, setKeys] = useState({ left: false, right: false, esc: false });

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const nodes = SECTIONS.map((section, index) => {
      const node = document.getElementById(section.id);
      return node ? { node, index } : null;
    }).filter(Boolean);
    if (!nodes.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const hit = nodes.find((item) => item.node === entry.target);
          if (hit) setActive(hit.index);
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );

    nodes.forEach((item) => observer.observe(item.node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const flash = (key) => {
      setKeys((current) => ({ ...current, [key]: true }));
      window.setTimeout(() => setKeys((current) => ({ ...current, [key]: false })), 220);
    };
    const onKeyDown = (event) => {
      if (event.key === 'ArrowLeft') flash('left');
      if (event.key === 'ArrowRight') flash('right');
      if (event.key === 'Escape') flash('esc');
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const total = String(SECTIONS.length).padStart(2, '0');

  return (
    <aside className="rail rail-left" aria-hidden="true">
      <span className="rail-tag">rail 01</span>

      <div className="rail-meter">
        <span style={{ transform: `scaleY(${progress})` }} />
      </div>

      <div className="rail-read">
        <b>{String(active + 1).padStart(2, '0')}</b>
        <span>/ {total}</span>
        <em>{Math.round(progress * 100)}%</em>
      </div>

      <div className="rail-quest">
        <span>quest</span>
        <b>{SECTIONS[active].label}</b>
      </div>

      <div className="rail-keys">
        <span className={keys.left ? 'is-hit' : undefined}>←</span>
        <span className={keys.right ? 'is-hit' : undefined}>→</span>
        <span className={keys.esc ? 'is-hit' : undefined}>esc</span>
      </div>
    </aside>
  );
}
