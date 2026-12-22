import React from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink, Trophy } from 'lucide-react';
import { portfolioData } from '../portfolioData';

const Certifications = () => {
  const certList = portfolioData.certifications;
  const nptelCount = portfolioData.nptelCertifications?.length || 0;
  const totalCount = certList.length + nptelCount;

  const coreCerts = certList.filter((cert) => cert.type !== 'participation');
  const participationCerts = certList.filter((cert) => cert.type === 'participation');

  const renderCertCard = (cert, index, isParticipation = false) => {
    const CardContent = (
      <>
        <div className={`cert-icon-wrapper ${isParticipation ? 'participation-icon' : ''}`}>
          {isParticipation ? <Trophy size={22} /> : <Award size={24} />}
        </div>
        <div className="cert-info">
          <div className="cert-title-row">
            <h3 className="cert-title">{cert.title}</h3>
            {cert.badge && (
              <span className="cert-participation-badge">{cert.badge}</span>
            )}
          </div>
          <span className="cert-issuer">
            {cert.issuer} {cert.date && `• ${cert.date}`}
          </span>
        </div>
        {cert.url && (
          <div className="cert-external-icon">
            <ExternalLink size={16} />
          </div>
        )}
      </>
    );

    if (cert.url) {
      return (
        <motion.a
          key={index}
          href={cert.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`cert-card ${isParticipation ? 'cert-card-participation' : ''}`}
          title={`View ${cert.title} certificate`}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '48px 0px' }}
          transition={{ duration: 0.5, delay: (index % 3) * 0.05 }}
          whileHover={{ y: -6, scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {CardContent}
        </motion.a>
      );
    }

    return (
      <motion.div
        key={index}
        className={`cert-card ${isParticipation ? 'cert-card-participation' : ''}`}
        style={{ cursor: 'default' }}
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '48px 0px' }}
        transition={{ duration: 0.5, delay: (index % 3) * 0.05 }}
        whileHover={{ y: -6, scale: 1.02 }}
      >
        {CardContent}
      </motion.div>
    );
  };

  return (
    <section id="certifications">
      <motion.div
        className="section-title-container"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '48px 0px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-title-header-row">
          <div>
            <span className="section-subtitle">Verified achievements</span>
            <h2>Certifications</h2>
          </div>
          <div
            className="certs-counter-badge total-counter-badge"
            title={`${totalCount} Total Verified Credentials (${coreCerts.length} Certifications + ${nptelCount} NPTEL + ${participationCerts.length} Participations)`}
          >
            <span className="certs-counter-number">{totalCount}</span>
            <span className="certs-counter-label">Total Credentials & Honors</span>
          </div>
        </div>
      </motion.div>

      {/* Primary Technical & Academic Certifications */}
      <div className="certs-grid">
        {coreCerts.map((cert, index) => renderCertCard(cert, index, false))}
      </div>

      {/* Down Low: Hackathons, Symposiums & Event Participation */}
      {participationCerts.length > 0 && (
        <div className="participation-section-divider">
          <motion.div
            className="participation-header-row"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '48px 0px' }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <span className="participation-subheading">HACKATHONS & SYMPOSIUMS</span>
              <h3 className="participation-heading">Event Participation & Appreciation</h3>
            </div>
            <div className="participation-count-chip">
              {participationCerts.length} Event Recognitions
            </div>
          </motion.div>

          <div className="certs-grid participation-grid">
            {participationCerts.map((cert, index) => renderCertCard(cert, index, true))}
          </div>
        </div>
      )}
    </section>
  );
};

export default Certifications;
