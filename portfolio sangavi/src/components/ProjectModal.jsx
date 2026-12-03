import { useEffect } from 'react';
import { X } from 'lucide-react';
import './ProjectModal.css';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div className="modal-header">
          <div>
            <p className="modal-index">{project.index}</p>
            <h3 id="project-modal-title" className="modal-title">
              {project.title}
            </h3>
            <p className="modal-category">{project.category}</p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close project details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="modal-grid">
          <div className="modal-block">
            <h4 className="modal-block__heading">Project Overview</h4>
            <p className="modal-block__text">{project.overview}</p>
          </div>

          <div className="modal-two-col">
            <div className="modal-block">
              <h4 className="modal-block__heading">Problem Statement</h4>
              <p className="modal-block__text">{project.problemStatement}</p>
            </div>
            <div className="modal-block">
              <h4 className="modal-block__heading">Proposed Solution</h4>
              <p className="modal-block__text">{project.proposedSolution}</p>
            </div>
          </div>

          <div className="modal-block">
            <h4 className="modal-block__heading">Key Features</h4>
            <ul className="modal-list">
              {project.keyFeatures.map((feature) => (
                <li key={feature}>
                  <span className="modal-list__dot" aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-two-col">
            <div className="modal-block">
              <h4 className="modal-block__heading">My Contribution</h4>
              <p className="modal-block__text">{project.contribution}</p>
            </div>
            <div className="modal-block">
              <h4 className="modal-block__heading">Technologies &amp; Verified Scope</h4>
              <ul className="modal-list">
                {project.verifiedTechnologies.map((item) => (
                  <li key={item}>
                    <span className="modal-list__dot" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
