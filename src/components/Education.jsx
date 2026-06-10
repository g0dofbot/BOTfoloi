import React from 'react';

export default function Education() {
  return (
    <section id="education" className="section-container edu-section" style={{ padding: '6rem 2rem', position: 'relative', zIndex: 10 }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '3rem', color: 'var(--color-text-primary)' }}>Education</h2>
      
      <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', flexWrap: 'wrap', alignItems: 'stretch' }}>
        
        <div className="glass-panel" style={{ flex: '1 1 280px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid var(--color-accent)' }}>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--color-text-primary)' }}>VIT University, Bhopal</h3>
          <div className="font-mono" style={{ color: 'var(--color-accent-secondary)', fontSize: '0.875rem' }}>BTech in CSE Core</div>
          <p style={{ color: 'var(--color-text-secondary)' }}>Class of 2026</p>
        </div>

        <div className="glass-panel" style={{ flex: '1 1 280px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', borderTop: '4px solid var(--color-accent-secondary)' }}>
          <h3 style={{ fontSize: '1.5rem', color: 'var(--color-text-primary)' }}>Agra Public School</h3>
          <div className="font-mono" style={{ color: 'var(--color-accent-secondary)', fontSize: '0.875rem' }}>PCM (Science)</div>
          <p style={{ color: 'var(--color-text-secondary)' }}>Class of 2021</p>
        </div>

      </div>
      <style>{`
        @media (max-width: 768px) {
          .edu-section { padding: 4rem 1rem !important; }
        }
      `}</style>
    </section>
  );
}
