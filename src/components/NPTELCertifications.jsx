import React from 'react';
import { motion } from 'framer-motion';
import { Award, Medal, Sparkles, Calendar, BookOpen } from 'lucide-react';
import { portfolioData } from '../portfolioData';

const NPTELCertifications = () => {
  const nptelList = portfolioData.nptelCertifications || [];

  return (
    <section id="nptel" className="nptel-section">
      <motion.div
        className="section-title-container"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '48px 0px' }}
        transition={{ duration: 0.6 }}
      >
        <div className="section-title-header-row">
          <div>
            <span className="section-subtitle">IIT & SWAYAM CERTIFIED</span>
            <h2 tabIndex={-1}>NPTEL CERTIFICATES</h2>
          </div>
          <div className="certs-counter-badge">
            <span className="certs-counter-number">{nptelList.length}</span>
            <span className="certs-counter-label">NPTEL Courses</span>
          </div>
        </div>
      </motion.div>

      <div className="nptel-grid">
        {nptelList.map((item, index) => {
          const isTopper = !!item.topper;
          const hasScore = !!item.score;

          return (
            <motion.div
              key={index}
              className={`nptel-card ${isTopper ? 'featured-topper' : ''} ${hasScore ? 'has-score' : ''}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '48px 0px' }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.05 }}
              whileHover={{ y: -6, scale: 1.015 }}
            >
              <div className="nptel-card-header">
                <div className={`nptel-icon-wrapper ${isTopper ? 'topper-icon' : ''}`}>
                  {isTopper ? <Sparkles size={22} /> : hasScore ? <Medal size={22} /> : <BookOpen size={22} />}
                </div>
                <div className="nptel-issuer-group">
                  <span className="nptel-issuer">{item.issuer}</span>
                  {item.period && (
                    <span className="nptel-period">
                      <Calendar size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                      {item.period}
                    </span>
                  )}
                </div>
              </div>

              <div className="nptel-card-body">
                <h3 className="nptel-title">{item.title}</h3>
                {item.duration && <span className="nptel-duration">{item.duration}</span>}
              </div>

              {(isTopper || hasScore || item.badge) && (
                <div className="nptel-badges">
                  {isTopper && (
                    <span className="nptel-badge-topper">
                      <Sparkles size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                      {item.topper}
                    </span>
                  )}
                  {hasScore && (
                    <span className="nptel-badge-score">
                      Score: {item.score}
                    </span>
                  )}
                  {item.badge && (
                    <span className="nptel-badge-elite">
                      <Award size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                      {item.badge}
                    </span>
                  )}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default NPTELCertifications;
