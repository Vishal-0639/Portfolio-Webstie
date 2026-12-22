import { Medal } from 'lucide-react';

export default function NPTELCertificate({ course }) {
  return (
    <article className="credential">
      <Medal size={22} />
      <div>
        <h3>{course.title}</h3>
        <p>{course.issuer}</p>
        <p>{[course.period, course.duration].filter(Boolean).join(' · ')}</p>
        {course.score && <strong>{[course.topper, course.score, course.badge].filter(Boolean).join(' · ')}</strong>}
      </div>
    </article>
  );
}
