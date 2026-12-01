const groups = [
  {
    title: 'Competitive programming',
    accent: 'var(--pink)',
    items: [
      'Codeforces Pupil — 1286 peak rating',
      '400+ DSA problems solved across competitive platforms',
    ],
  },
  {
    title: 'Certifications',
    accent: 'var(--amber)',
    items: ['AWS Cloud Solutions Architect — Ethnus', 'Salesforce Developer 1 — Ethnus'],
  },
  {
    title: 'Leadership',
    accent: 'var(--mint)',
    items: [
      'Increased campus recycling by 40% by mobilizing 200+ students as Project Lead, University Environmental Initiative.',
      'Boosted student event engagement by 30% as Media Director, University Events.',
    ],
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="sec">
      <div className="wrap">
        <div className="sec-head reveal" data-jp="実績">
          <span className="sec-index">06</span>
          <h2 className="sec-title">Leadership, Achievements &amp; Certifications</h2>
          <span className="sec-rule" />
        </div>

        <div className="ach-grid">
          {groups.map((group, index) => (
            <article
              className="pixel-panel entry ach reveal"
              key={group.title}
              style={{ borderLeftColor: group.accent, '--d': `${100 + index * 80}ms` }}
            >
              <h3>{group.title}</h3>
              <ul className="entry-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
