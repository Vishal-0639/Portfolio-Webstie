import { ArrowUpRight, ChevronDown, Github, Milk } from 'lucide-react';

function DeliveryMap() {
  return (
    <div className="delivery-map" aria-hidden="true">
      <svg viewBox="0 0 640 360" fill="none">
        <defs>
          <pattern id="street" width="128" height="96" patternUnits="userSpaceOnUse" patternTransform="rotate(-27)">
            <path d="M0 0H128V96H0Z M38 0V96 M38 55H128" stroke="#7195bd" strokeOpacity=".22" strokeWidth="2" />
          </pattern>
        </defs>
        <rect width="640" height="360" fill="url(#street)" />
        <path d="M-20 240C120 110 230 450 407 253S446 149 672 40" stroke="#225984" strokeWidth="26" opacity=".55" />
        <path d="M-10 48L42 150L162 89L217 197L129 242L168 319L383 210L333 112L490 32L608 264L521 309L560 385"
          stroke="#78e4ff" strokeWidth="4" strokeLinejoin="round" />
        {[[42,150], [162,89], [129,242], [383,210], [490,32], [608,264]].map(([x,y]) =>
          <circle key={x} cx={x} cy={y} r="7" stroke="#80eaff" strokeWidth="4" fill="#051c3a" />
        )}
      </svg>
      <span><Milk size={36} /> MILZO</span>
    </div>
  );
}

export default function ProjectCard({ project, number }) {
  const { id, title, description, technologies, image, github, demo, label, study } = project;
  return (
    <article className="work-row" aria-labelledby={id}>
      <div className="work-art">
        {image ? (
          <img src={image} alt={title + ' homepage'} loading="lazy" decoding="async" />
        ) : <DeliveryMap />}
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
    </article>
  );
}
