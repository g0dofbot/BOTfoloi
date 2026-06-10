import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';

export default function Hero({ setIsBotOpen }) {
  const containerRef = useRef(null);
  const badge1Ref = useRef(null);
  const badge2Ref = useRef(null);
  const badge3Ref = useRef(null);
  const badge4Ref = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth - 0.5) * 20;
      const yPos = (clientY / window.innerHeight - 0.5) * 20;

      gsap.to(badge1Ref.current, { x: xPos * 1.5, y: yPos * 1.5, duration: 0.5, ease: 'power2.out' });
      gsap.to(badge2Ref.current, { x: -xPos * 2, y: -yPos * 2, duration: 0.5, ease: 'power2.out' });
      gsap.to(badge3Ref.current, { x: xPos * -1.2, y: yPos * 1.8, duration: 0.5, ease: 'power2.out' });
      gsap.to(badge4Ref.current, { x: -xPos * 1.5, y: -yPos * 1.5, duration: 0.5, ease: 'power2.out' });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="section-container" 
      style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', position: 'relative' }}
    >
      <div style={{ maxWidth: '800px', zIndex: 10, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <img 
          src="/pp.jpg" 
          alt="Abhinav Vashishtha" 
          className="glow-effect"
          style={{ 
            width: '140px', 
            height: '140px', 
            borderRadius: '50%', 
            objectFit: 'cover', 
            border: '2px solid var(--color-accent)', 
            boxShadow: '0 0 30px rgba(139, 92, 246, 0.4)' 
          }} 
        />
        <div>
          <h1 style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', letterSpacing: '-0.02em', marginBottom: '1rem', marginTop: 0 }}>
            Abhinav <span className="text-accent glow-text" style={{ fontStyle: 'italic' }}>Vashishtha</span>
          </h1>
          <p style={{ fontSize: 'clamp(1.125rem, 2vw, 1.5rem)', color: 'var(--color-text-secondary)', marginBottom: '2rem', maxWidth: '600px' }}>
            A Full-Stack Web & AI Engineer known as "<span 
              className="text-accent font-mono" 
              style={{ cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '4px', position: 'relative', zIndex: 50 }}
              onClick={() => setIsBotOpen(true)}
              onMouseEnter={(e) => e.target.style.textShadow = '0 0 10px var(--color-accent)'}
              onMouseLeave={(e) => e.target.style.textShadow = 'none'}
            >bot</span>" among peers. Balancing rigorous technical architecture with a conversational, deep-thinking approach.
          </p>
        </div>
      </div>

      {/* Reactive Badges */}
      <div 
        ref={badge1Ref}
        className="glass-panel font-mono reactive-badge"
        style={{
          position: 'absolute',
          top: '20%',
          right: '15%',
          padding: '0.75rem 1.25rem',
          fontSize: '0.875rem',
          color: 'var(--color-accent-secondary)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          transition: 'border-color 0.3s ease',
          cursor: 'default'
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-accent-secondary)'}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
      >
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-accent-secondary)', boxShadow: '0 0 10px var(--color-accent-secondary)' }} />
        1286 Pupil | Codeforces
      </div>

      <div 
        ref={badge2Ref}
        className="glass-panel font-mono reactive-badge"
        style={{
          position: 'absolute',
          bottom: '25%',
          right: '25%',
          padding: '0.75rem 1.25rem',
          fontSize: '0.875rem',
          color: 'var(--color-accent)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          transition: 'border-color 0.3s ease',
          cursor: 'default'
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--color-accent)'}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
      >
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--color-accent)', boxShadow: '0 0 10px var(--color-accent)' }} />
        AWS Cloud Solutions Architect
      </div>

      <div 
        ref={badge3Ref}
        className="glass-panel font-mono reactive-badge"
        style={{
          position: 'absolute',
          bottom: '15%',
          left: '10%',
          padding: '0.75rem 1.25rem',
          fontSize: '0.875rem',
          color: '#10B981', // Emerald green for contrast
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          transition: 'border-color 0.3s ease',
          cursor: 'default'
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = '#10B981'}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
      >
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10B981', boxShadow: '0 0 10px #10B981' }} />
        Salesforce Developer 1
      </div>

      <div 
        ref={badge4Ref}
        className="glass-panel font-mono reactive-badge"
        style={{
          position: 'absolute',
          top: '12%',
          left: '20%',
          padding: '0.75rem 1.25rem',
          fontSize: '0.875rem',
          color: '#F59E0B', // Amber for security
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          transition: 'border-color 0.3s ease',
          cursor: 'default'
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = '#F59E0B'}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--glass-border)'}
      >
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#F59E0B', boxShadow: '0 0 10px #F59E0B' }} />
        Certified LLM Security Professional
      </div>
      <style>{`
        @media (max-width: 768px) {
          .reactive-badge { display: none !important; }
        }
      `}</style>
    </section>
  );
}
