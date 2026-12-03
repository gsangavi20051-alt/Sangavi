import { useState } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import Reveal from '../components/Reveal';
import { projectsData } from '../data/portfolioData';
import './Projects.css';

function ProjectCard({ project, onOpenDetail }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <article className="project-card">
      <div className="project-card__layout">
        <div>
          <div className="project-card__meta">
            <span className="project-card__index">{project.index}</span>
            <span className="project-card__category">{project.category}</span>
          </div>

          <h3 className="project-card__title">{project.title}</h3>
          <p className="project-card__summary">{project.summary}</p>

          <div className="project-card__highlights" aria-label="Project Highlights">
            {project.highlights.map((item) => (
              <span key={item} className="project-highlight-pill">
                {item}
              </span>
            ))}
          </div>

          <div className="project-card__tabs" role="tablist" aria-label={`${project.shortTitle} details`}>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'overview'}
              className={`project-tab ${activeTab === 'overview' ? 'project-tab--active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'problem'}
              className={`project-tab ${activeTab === 'problem' ? 'project-tab--active' : ''}`}
              onClick={() => setActiveTab('problem')}
            >
              Problem &amp; Solution
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'features'}
              className={`project-tab ${activeTab === 'features' ? 'project-tab--active' : ''}`}
              onClick={() => setActiveTab('features')}
            >
              Key Features
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'tech'}
              className={`project-tab ${activeTab === 'tech' ? 'project-tab--active' : ''}`}
              onClick={() => setActiveTab('tech')}
            >
              Verified Scope
            </button>
          </div>

          <div className="project-card__detail-box">
            {activeTab === 'overview' && <p>{project.overview}</p>}
            {activeTab === 'problem' && (
              <p>
                <strong>Problem:</strong> {project.problemStatement}{' '}
                <strong>Solution:</strong> {project.proposedSolution}
              </p>
            )}
            {activeTab === 'features' && (
              <ul className="project-card__feature-list">
                {project.keyFeatures.map((feat) => (
                  <li key={feat}>
                    <span className="project-card__feature-dot" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}
            {activeTab === 'tech' && <p>{project.verifiedTechnologies[0]}</p>}
          </div>

          <div className="project-card__actions">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onOpenDetail(project)}
            >
              <Layers size={15} />
              <span>Full Project Case Study</span>
              <ArrowUpRight size={15} />
            </button>

          </div>
        </div>

      </div>
    </article>
  );
}

export default function Projects({ onOpenProject }) {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <div className="section-header">
            <span className="mono-eyebrow">03 / Featured Work</span>
            <h2 className="section-title">Selected Engineering Projects</h2>
            <p className="section-subtitle">
              Applied systems built to solve practical career readiness and civic sustainability challenges.
            </p>
          </div>
        </Reveal>

        <div className="projects__list">
          {projectsData.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 90}>
              <ProjectCard
                project={project}
                onOpenDetail={onOpenProject}
              />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
