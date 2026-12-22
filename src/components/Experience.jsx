import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import { portfolioData } from '../portfolioData';

export default function Experience() {
  return (
    <section id="experience" aria-labelledby="internships">
      <div className="section-title-container">
        <span className="section-subtitle">Work experience</span>
        <h2 id="internships" tabIndex={-1}>Internships</h2>
      </div>
      <ol className="jobs">
        {portfolioData.experience.map(item => (
          <motion.li key={item.company}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="job-meta">
              <strong>{item.company}</strong>
              <span>{item.period}</span>
            </div>
            <div className="job-body">
              <h3>{item.role}</h3>
              <p>{item.details}</p>
              {item.projectLink && (
                <a href={item.projectLink} target="_blank" rel="noopener noreferrer">
                  <Github size={16} /> {item.projectName} repository <ArrowUpRight size={16} />
                </a>
              )}
              <ul className="work-stack" aria-label="Skills">
                {item.tags.map(tag => <li key={tag}>{tag}</li>)}
              </ul>
            </div>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
