import { useState } from 'react';
import { ArrowUpRight, Award, Trophy } from 'lucide-react';
import { portfolioData } from '../portfolioData';
import NPTELCertificate from './NPTELCertifications';

const { certifications, nptelCertifications } = portfolioData;
const courses = nptelCertifications.map(course => ({ ...course, type: 'nptel' }));
const all = [...courses, ...certifications];
const groups = {
  Featured: all.filter(item => item.featured),
  NPTEL: courses,
  Certificates: certifications.filter(item => item.type !== 'participation'),
  Events: certifications.filter(item => item.type === 'participation'),
  All: all,
};

function Credential({ item }) {
  if (item.type === 'nptel') return <NPTELCertificate course={item} />;
  const Icon = item.type === 'participation' ? Trophy : Award;
  const content = (
    <>
      <Icon size={22} />
      <div>
        <h3>{item.title}</h3>
        <p>{[item.issuer, item.date].filter(Boolean).join(' · ')}</p>
        {item.badge && <strong>{item.badge}</strong>}
      </div>
    </>
  );
  if (!item.url) return <article className="credential">{content}</article>;
  return (
    <a className="credential" href={item.url} target="_blank" rel="noopener noreferrer">
      {content}
      <ArrowUpRight size={18} />
    </a>
  );
}

export default function Certifications() {
  const [filter, setFilter] = useState('Featured');
  const results = groups[filter];
  return (
    <section id="certifications" aria-labelledby="credentials-heading">
      <div className="section-title-container">
        <span className="section-subtitle">Courses &amp; events</span>
        <h2 id="credentials-heading">Credentials</h2>
      </div>
      <div className="credential-filters" role="group" aria-label="Filter credentials">
        {Object.entries(groups).map(([name, entries]) => (
          <button type="button" key={name} onClick={() => setFilter(name)}
            aria-pressed={name === filter} aria-controls="credential-list">
            {name} <span>{entries.length}</span>
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">{filter} · {results.length} results</p>
      <div className="credential-grid" id="credential-list">
        {results.map(item => <Credential key={item.title} item={item} />)}
      </div>
    </section>
  );
}
