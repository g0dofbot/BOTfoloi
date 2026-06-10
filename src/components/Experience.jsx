import React from 'react';

const experiences = [
  {
    role: 'Software QA Tester',
    company: 'Testio',
    desc: 'Executed rigorous manual and exploratory testing across mobile and web applications, documenting structured defects to accelerate resolution times for real-world consumer applications.'
  },
  {
    role: 'UX Testing Specialist',
    company: 'Dscout',
    desc: 'Reviewed pre-release designs, analyzed user navigation flows, and authored comprehensive feedback reports that directly influenced product and design teams.'
  }
];

const leadership = [
  {
    title: 'Digital Media Strategist',
    desc: 'Directed digital media strategies for university events, increasing engagement by 30%, and mobilized hundreds of students for high-impact environmental drives.'
  }
];

export default function Experience() {
  return (
    <section className="section-container exp-section" style={{ padding: '8rem 2rem', position: 'relative', zIndex: 10 }}>
      <div className="exp-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '4rem' }}>
        
        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--color-text-primary)' }}>Experience</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {experiences.map((exp, i) => (
              <div key={i} className="glass-panel" style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', color: 'var(--color-accent)', marginBottom: '0.5rem' }}>{exp.role}</h3>
                <div className="font-mono" style={{ fontSize: '0.875rem', color: 'var(--color-accent-secondary)', marginBottom: '1rem' }}>{exp.company}</div>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>{exp.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--color-text-primary)' }}>Leadership & Impact</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {leadership.map((item, i) => (
              <div key={i} className="glass-panel" style={{ padding: '2rem', borderLeft: '4px solid var(--color-accent-secondary)' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
      <style>{`
        @media (max-width: 768px) {
          .exp-section { padding: 4rem 1rem !important; }
        }
      `}</style>
    </section>
  );
}
