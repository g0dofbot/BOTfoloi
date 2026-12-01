import { Globe, Mail } from 'lucide-react';

const GithubIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a5.4 5.4 0 0 0-1.5-3.8 5.3 5.3 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.3 13.3 0 0 0-7 0C6.2 1.5 5 1.9 5 1.9a5.3 5.3 0 0 0-.1 3.8 5.4 5.4 0 0 0-1.5 3.8c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const links = [
  {
    label: 'Email',
    value: 'abhinavvashishtha14@gmail.com',
    href: 'mailto:abhinavvashishtha14@gmail.com',
    icon: <Mail size={18} />,
  },
  {
    label: 'Portfolio',
    value: 'botfoolio.vercel.app',
    href: 'https://botfoolio.vercel.app/',
    icon: <Globe size={18} />,
  },
  {
    label: 'GitHub',
    value: 'github.com/g0dofbot',
    href: 'https://github.com/g0dofbot',
    icon: <GithubIcon />,
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/abhinav-vashishtha-godofbot',
    href: 'https://www.linkedin.com/in/abhinav-vashishtha-godofbot/',
    icon: <LinkedinIcon />,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="sec">
      <div className="wrap">
        <div className="sec-head reveal" data-jp="連絡">
          <span className="sec-index">07</span>
          <h2 className="sec-title">Let’s connect</h2>
          <span className="sec-rule" />
        </div>

        <div className="contact-grid">
          <div className="reveal">
            <p className="contact-copy">
              I’m open to remote roles in AI engineering, backend development, and automation.
            </p>
            <p className="contact-location">
              <span className="chip-dot" style={{ background: 'var(--mint)' }} />
              India · Open to remote
            </p>
          </div>

          <div className="contact-links reveal" style={{ '--d': '140ms' }}>
            {links.map((link) => (
              <a
                className="contact-link"
                key={link.label}
                href={link.href}
                target={link.href.startsWith('http') ? '_blank' : undefined}
                rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
              >
                {link.icon}
                <span className="contact-label">{link.label}</span>
                <span className="contact-value">{link.value}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
