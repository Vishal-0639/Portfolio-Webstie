import { motion } from 'framer-motion';
import { Github, Linkedin, Instagram, Code, Film, Tv } from 'lucide-react';
import { portfolioData } from '../portfolioData';

const ThankYou = () => {
  const { name } = portfolioData.personalInfo;
  const { github, linkedin, leetcode, instagram, letterboxd, serializd } = portfolioData.socialLinks;

  return (
    <motion.section id="thankyou" className="thankyou-section"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <div className="thankyou-title-block">
        <h2 className="thankyou-title">THANK YOU</h2>
        <span className="thankyou-year">{new Date().getFullYear()}</span>
      </div>

      <p className="thankyou-subtitle">
        I appreciate you taking the time to review my portfolio. Feel free to explore my source repositories or connect with me via social handles.
      </p>
      
      <div className="thankyou-socials">
        {instagram && (
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="thankyou-social-btn"
            aria-label="Instagram Profile"
            title="Instagram"
          >
            <Instagram size={20} />
          </a>
        )}
        {github && (
          <a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="thankyou-social-btn"
            aria-label="GitHub Profile"
            title="GitHub"
          >
            <Github size={20} />
          </a>
        )}
        {linkedin && (
          <a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="thankyou-social-btn"
            aria-label="LinkedIn Profile"
            title="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        )}
        {leetcode && (
          <a
            href={leetcode}
            target="_blank"
            rel="noopener noreferrer"
            className="thankyou-social-btn"
            aria-label="LeetCode Profile"
            title="LeetCode"
          >
            <Code size={20} />
          </a>
        )}
        {letterboxd && (
          <a
            href={letterboxd}
            target="_blank"
            rel="noopener noreferrer"
            className="thankyou-social-btn"
            aria-label="Letterboxd Profile"
            title="Letterboxd"
          >
            <Film size={20} />
          </a>
        )}
        {serializd && (
          <a
            href={serializd}
            target="_blank"
            rel="noopener noreferrer"
            className="thankyou-social-btn"
            aria-label="Serializd Profile"
            title="Serializd"
          >
            <Tv size={20} />
          </a>
        )}
      </div>

      <div className="thankyou-footer">
        <p>&copy; {new Date().getFullYear()} {name}. All rights reserved.</p>
      </div>
    </motion.section>
  );
};

export default ThankYou;
