import { Award, BookOpen, FileText } from 'lucide-react';
import Reveal from '../components/Reveal';
import { researchData } from '../data/portfolioData';
import './Research.css';

export default function Research({ onConfigurableClick }) {
  return (
    <section id="research" className="section research bg-grid-subtle">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-eyebrow">04 / Academic &amp; Research Inquiry</span>
            <h2 className="section-title">Research, Ideas &amp; Innovation</h2>
            <p className="section-subtitle">
              Exploring sustainable green electronics and next-generation intelligent computing architectures across national conference venues.
            </p>
          </div>
        </Reveal>

        <div className="research__grid">
          {researchData.map((paper, idx) => (
            <Reveal key={paper.id} delay={idx * 90}>
              <article
                className={`research-card ${
                  paper.recognition ? 'research-card--award' : ''
                }`}
              >
                <div className="research-card__header">
                  <span className="research-card__index">{paper.index}</span>
                  {paper.recognition && (
                    <span className="research-card__award">
                      <Award size={14} />
                      <span>{paper.recognition}</span>
                    </span>
                  )}
                </div>

                <p className="research-card__category">{paper.category}</p>
                <h3 className="research-card__title">{paper.title}</h3>

                <p className="research-card__venue">
                  <BookOpen size={15} className="research-card__venue-icon" />
                  <span>{paper.venue}</span>
                </p>

                <p className="research-card__summary">{paper.summary}</p>

                <div className="research-card__abstract-box">
                  <p className="research-card__abstract-label">Abstract</p>
                  <p className="research-card__abstract-text">{paper.abstract}</p>
                </div>

                <ul className="research-card__tags" aria-label="Research Topics">
                  {paper.tags.map((tag) => (
                    <li key={tag} className="research-tag">
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="research-card__footer">
                  <span className="research-card__status">
                    {paper.documentUrl ? 'Document available' : 'PDF / Manuscript Link Placeholder'}
                  </span>

                  {paper.documentUrl ? (
                    <a
                      href={paper.documentUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <FileText size={15} />
                      <span>Read Paper PDF</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() =>
                        onConfigurableClick(
                          `${paper.index} PDF/document link is configurable in src/data/portfolioData.js.`
                        )
                      }
                    >
                      <FileText size={15} />
                      <span>Paper PDF (Configurable)</span>
                    </button>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
