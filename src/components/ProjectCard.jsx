import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Github } from 'lucide-react';

export default function ProjectCard({ project, number }) {
  const { id, title, description, technologies, image, github, demo, label, study } = project;
  return (
    <motion.article className="work-row" aria-labelledby={id}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "64px 0px" }}
    >
      <div className="work-art">
        <img src={image} alt={title + ' homepage'} loading="lazy" decoding="async" />
      </div>
      <div className="work-info">
        <div className="work-label">
          <span>0{number}</span> {label}
        </div>
        <h3 id={id}>{title}</h3>
        <p>{description}</p>
        <ul className="work-stack" aria-label="Technologies">
          {technologies.map(tech => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="work-links">
          {demo && (
            <a href={demo} target="_blank" rel="noopener noreferrer" aria-label={'Live demo of ' + title}>
              Live demo <ArrowUpRight size={16} />
            </a>
          )}
          <a href={github} target="_blank" rel="noopener noreferrer" aria-label={title + ' on GitHub'}>
            <Github size={16} /> GitHub
          </a>
        </div>
        <details className="project-notes">
          <summary aria-label={'Case study for ' + title}>Case study <ChevronDown size={16} /></summary>
          {study.map(({ heading, text }) => (
            <div key={heading}>
              <h4>{heading}</h4>
              <p>{text}</p>
            </div>
          ))}
          {project.endpoints?.map(endpoint => <code key={endpoint}>{endpoint}</code>)}
        </details>
      </div>
    </motion.article>
  );
}
