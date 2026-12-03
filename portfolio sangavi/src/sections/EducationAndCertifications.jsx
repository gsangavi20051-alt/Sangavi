import { BadgeCheck, GraduationCap } from 'lucide-react';
import Reveal from '../components/Reveal';
import { certificationsData, educationData } from '../data/portfolioData';
import './EducationAndCertifications.css';

export function Education() {
  return (
    <section id="education" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-eyebrow">07 / Academic Background</span>
            <h2 className="section-title">Education</h2>
            <p className="section-subtitle">
              Academic foundation in Computer Science and Engineering.
            </p>
          </div>
        </Reveal>

        <div className="edu-timeline">
          {educationData.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 80}>
              <article className="edu-card">
                <div className="edu-card__top">
                  <span className="edu-card__period">{edu.period}</span>
                  <span className="edu-card__score">
                    {edu.scoreLabel}: {edu.scoreValue}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <GraduationCap size={18} color="#9D7BFF" aria-hidden="true" />
                  <h3 className="edu-card__degree">{edu.degree}</h3>
                </div>

                <p className="edu-card__inst">{edu.institution}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-eyebrow">08 / Continuous Learning</span>
            <h2 className="section-title">Certifications</h2>
            <p className="section-subtitle">
              Verified coursework and training across Industry 4.0, Python, online privacy &amp; security, and AWS cloud simulations.
            </p>
          </div>
        </Reveal>

        <div className="certs-grid">
          {certificationsData.map((cert, idx) => (
            <Reveal key={cert.id} delay={idx * 70}>
              <article className="cert-card">
                <div className="cert-card__top">
                  <span className="cert-card__issuer">{cert.issuer}</span>
                  <span className="cert-card__category">{cert.category}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                  <BadgeCheck
                    size={19}
                    color="#38BDF8"
                    style={{ marginTop: '4px', flexShrink: 0 }}
                    aria-hidden="true"
                  />
                  <h3 className="cert-card__title">{cert.title}</h3>
                </div>

              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
