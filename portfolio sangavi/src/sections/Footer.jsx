import { siteConfig } from '../data/portfolioData';
import './Footer.css';

export default function Footer({ onConfigurableClick }) {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__name">{siteConfig.name}</p>
          <p className="footer__meta">Computer Science &amp; Engineering</p>
          <p className="footer__pillars">AI | Data Analytics | Research</p>
        </div>

        <div className="footer__right">
          <div className="footer__links">
            <a href={siteConfig.githubUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            {siteConfig.linkedinUrl ? (
              <a href={siteConfig.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onConfigurableClick(
                    'LinkedIn URL is a configurable placeholder in src/data/portfolioData.js.'
                  )
                }
              >
                LinkedIn
              </button>
            )}
            <a href={`mailto:${siteConfig.email}`}>Email</a>
          </div>

          <p className="footer__copy">
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
