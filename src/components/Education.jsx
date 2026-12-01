const education = [
  {
    school: 'Vellore Institute of Technology (VIT)',
    course: 'B.Tech in Computer Science Engineering',
    year: 'Sep 2022 – Oct 2026',
    accent: 'var(--violet)',
    note: 'CGPA 8.47 / 10.0 (~85%). Recent graduate — all coursework and exams complete; holds a Provisional Degree Certificate.',
  },
  {
    school: 'School',
    course: '10th & 12th grade',
    year: '75%+ aggregate',
    accent: 'var(--amber)',
    note: 'Science stream (PCM) in 12th grade.',
  },
];

export default function Education() {
  return (
    <section id="education" className="sec">
      <div className="wrap">
        <div className="sec-head reveal" data-jp="学歴">
          <span className="sec-index">05</span>
          <h2 className="sec-title">Education</h2>
          <span className="sec-rule" />
        </div>

        <div className="grid-2">
          {education.map((item, index) => (
            <article
              className="pixel-panel entry reveal"
              key={item.school}
              style={{ borderLeftColor: item.accent, '--d': `${120 + index * 90}ms` }}
            >
              <h3>{item.school}</h3>
              <div className="org mint">{item.course}</div>
              <p className="meta">{item.year}</p>
              <p className="entry-note">{item.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
