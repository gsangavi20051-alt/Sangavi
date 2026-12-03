import { ArrowDown, ArrowRight, Download, Github, Linkedin, Sparkles } from 'lucide-react';
import profilePhoto from '../assets/sangavi-profile.jpg';
import { siteConfig } from '../data/portfolioData';
import './Hero.css';

export default function Hero({ onConfigurableClick }) {
  return (
    <section id="home" className="hero bg-grid-subtle">
      <div className="hero__glow" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            <span>B.E. Computer Science &amp; Engineering · 2023–2027</span>
          </div>

          <p className="hero__name">{siteConfig.name}</p>
          <p className="hero__identity">{siteConfig.roleTitle}</p>

          <div className="hero__pillars" aria-label="Core Focus Pillars">
            {siteConfig.pillars.map((pillar, idx) => (
              <span key={pillar}>
                {pillar}
                {idx < siteConfig.pillars.length - 1 && (
                  <span className="hero__pillar-sep"> &nbsp;|&nbsp; </span>
                )}
              </span>
            ))}
          </div>

          <h1 className="hero__headline">
            <span className="hero__headline-accent">{siteConfig.tagline}</span>
          </h1>

          <p className="hero__intro">{siteConfig.heroIntro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn-primary">
              <span>View My Work</span>
              <ArrowRight size={16} />
            </a>

            <a href="#research" className="btn btn-secondary">
              <Sparkles size={16} />
              <span>Explore Research</span>
            </a>

            <a
              href={siteConfig.resumeUrl}
              download={siteConfig.resumeFileName}
              className="btn btn-ghost"
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero__socials">
            <span className="hero__social-label">Profiles</span>
            <div className="hero__social-links">
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hero__icon-btn"
                aria-label="GitHub Profile"
              >
                <Github size={16} />
                <span>GitHub</span>
              </a>

              {siteConfig.linkedinUrl ? (
                <a
                  href={siteConfig.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero__icon-btn"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              ) : (
                <button
                  type="button"
                  className="hero__icon-btn"
                  aria-label="LinkedIn Profile Placeholder"
                  onClick={() =>
                    onConfigurableClick(
                      'LinkedIn URL is a configurable placeholder — add your profile URL in src/data/portfolioData.js.'
                    )
                  }
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="hero__visual-wrap">
          <div className="hero__frame">
            <span className="hero__corner hero__corner--tl" aria-hidden="true" />
            <span className="hero__corner hero__corner--br" aria-hidden="true" />

            <svg
              className="hero__neural-bg"
              viewBox="0 0 360 420"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M28 48L110 22L245 38L332 82M24 378L128 395L260 368L336 392"
                stroke="url(#neuralGrad)"
                strokeWidth="1"
              />
              <circle cx="28" cy="48" r="3" fill="#9D7BFF" />
              <circle cx="245" cy="38" r="3" fill="#38BDF8" />
              <circle cx="332" cy="82" r="2.5" fill="#9D7BFF" />
              <circle cx="128" cy="395" r="2.5" fill="#38BDF8" />
              <defs>
                <linearGradient id="neuralGrad" x1="0" y1="0" x2="360" y2="420">
                  <stop stopColor="#9D7BFF" />
                  <stop offset="1" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
            </svg>

            <div className="hero__portrait-box">
              <img
                src={profilePhoto}
                alt="Sangavi Gunasekaran — Computer Science and Engineering Student"
                className="hero__portrait"
              />
            </div>

            <div className="hero__frame-meta">
              <span className="hero__frame-title">AI · Data · Research</span>
              <span className="hero__frame-loc">Theni, IN</span>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll-cue" aria-label="Scroll to About section">
        <span>Scroll</span>
        <ArrowDown size={13} />
      </a>
    </section>
  );
}
