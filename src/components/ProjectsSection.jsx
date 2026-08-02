import React, { useMemo, useState } from 'react';
import VercelIcon from './VercelIcon';
import { projects } from '../data/content';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'website', label: 'Website' },
  { id: 'blender', label: 'Blender' },
];

function ProjectLinks({ project }) {
  if (!project.repo && !project.demo) return null;

  return (
    <div className="project-bento-links">
      {project.repo && (
        <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub repository`}>
          <i className="fa-brands fa-github" />
        </a>
      )}
      {project.demo && (
        <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.title} live demo`}>
          <VercelIcon />
        </a>
      )}
    </div>
  );
}

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return projects;
    return projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  return (
    <section id="projects" className="projects-section">
      <div className="container projects-section-container">
        <h2 className="projects-section-title reveal reveal-pop">Featured Projects</h2>

        <div className="skills-filter-group projects-filter-group reveal reveal-pop reveal-delay-1" role="tablist" aria-label="Filter projects">
          {FILTERS.map((filter) => (
            <button
              key={filter.id}
              type="button"
              role="tab"
              aria-selected={activeFilter === filter.id}
              className={`skills-filter-btn text-danger${activeFilter === filter.id ? ' active' : ''}`}
              onClick={() => setActiveFilter(filter.id)}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="projects-bento-grid" key={activeFilter}>
          {filteredProjects.map((project, index) => (
            <article
              key={project.title}
              className={`project-bento-card reveal reveal-pop reveal-delay-${Math.min(index + 1, 6)}`}
            >
              <div className="project-bento-media">
                <img src={project.image} alt={project.title} loading="lazy" />
              </div>
              <div className="project-bento-body">
                <h3 className="project-bento-title">{project.title}</h3>
                <p className="project-bento-text">{project.text}</p>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
