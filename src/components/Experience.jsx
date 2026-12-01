
const experiences = [
  {
    role: 'AI Intern',
    company: 'An AI company',
    place: 'Remote',
    dates: 'Nov 2026 – Present',
    bullets: [
      'Improved the accuracy and reliability of a client’s AI document-processing outputs, by benchmarking model results against expert-approved reference outputs.',
      'Strengthened document evaluation quality for the client, by currently building evaluation pipelines and refining prompts across existing LLMs.',
    ],
    tech: ['LLMs', 'Prompt Engineering', 'LLM Evaluation Pipelines', 'Document Processing', 'Benchmarking'],
  },
  {
    role: 'Freelance AI & Automation Engineer',
    company: 'Enterprise client',
    place: 'Remote',
    dates: '2026',
    bullets: [
      "Automated end-to-end long-form video localization across 600+ minutes of enterprise media, by architecting a Python, FastAPI, and ffmpeg pipeline that chunks video under Perso AI's 30-min limit and stitches translated segments.",
      'Eliminated manual translation QA bottlenecks across multi-stage dubbing runs, by engineering an automated Gemini API validation layer that triggers re-dub retries up to a retry ceiling before human escalation.',
      'Accelerated localized visual production with 20+ digital art assets delivered to date, by integrating asynchronous Seedream 5.0 Pro API generation workflows into the production service layer.',
    ],
    tech: ['Python', 'FastAPI', 'ffmpeg', 'Perso AI', 'Gemini API', 'Seedream 5.0 Pro', 'Automation', 'QA'],
  },
  {
    role: 'Freelance QA Tester',
    company: 'Crowdtesting platform',
    place: 'Remote',
    dates: 'Jan 2024 – Jan 2025',
    bullets: [
      'Validated functional mobile release quality across 15+ structured test cases and 10+ reproduced defects for NDA client apps, by executing systematic device testing with detailed step-by-step reproduction logs.',
    ],
    tech: ['Manual QA', 'Mobile Testing', 'Defect Reproduction', 'Test Cases'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="sec">
      <div className="wrap">
        <div className="sec-head reveal" data-jp="職歴">
          <span className="sec-index">03</span>
          <h2 className="sec-title">Experience</h2>
          <span className="sec-rule" />
        </div>

        <div className="col-stack">
          {experiences.map((exp, index) => (
            <article
              className="pixel-panel entry entry-wide reveal"
              key={exp.role}
              style={{ borderLeftColor: index === 0 ? 'var(--mint)' : 'var(--pink)', '--d': `${120 + index * 90}ms` }}
            >
              <div className="entry-head">
                <h3>{exp.role}</h3>
                <span className="entry-dates">{exp.dates}</span>
              </div>
              <div className="org pink">
                {exp.company} · {exp.place}
              </div>
              <ul className="entry-list">
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              <div className="tags">
                {exp.tech.map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
