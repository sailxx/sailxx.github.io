import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { site } from '@/content/site';

export function Command({ children }: { children: React.ReactNode }) {
  return <p className="command"><code><span aria-hidden="true">$ </span>{children}</code></p>;
}

export function Footer() {
  return <footer className="footer" id="contact" aria-labelledby="contact-title">
    <div className="wrap">
      <div className="contact">
        <h2 id="contact-title" className="contact-title"><span className="section-marker">Get in touch</span><span className="contact-cursor" aria-hidden="true">_</span></h2>
        {(['Socials', 'Contact'] as const).map(group => (
          <nav key={group} aria-label={group}>
            <p className="contact-label">{group}</p>
            <ul className="contact-links">
              {site.social.filter(link => link.group === group && link.url).map(({ label, url }) => (
                <li key={label}><a href={url}>{label} <ArrowUpRight size={13} aria-hidden="true" /></a></li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="footer-meta">
        <p>© {new Date().getUTCFullYear()} {site.handle}</p>
        <a className="top-link" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
      </div>
    </div>
  </footer>;
}
