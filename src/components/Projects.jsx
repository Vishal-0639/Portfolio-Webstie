import ProjectCard from './ProjectCard';
import { portfolioData } from '../portfolioData';

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-heading">
      <div className="section-title-container">
        <span className="section-subtitle">Engineering portfolio</span>
        <h2 id="projects-heading" tabIndex={-1}>Selected work</h2>
      </div>
      {portfolioData.projects.map((project, index) => (
        <ProjectCard key={project.id} project={project} number={index + 1} />
      ))}
    </section>
  );
}
