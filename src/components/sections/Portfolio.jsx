import React from 'react';
import { motion } from 'framer-motion';

import PortfolioItem from '../cards/PortfolioItem';
import AnimatedSection from '../common/AnimatedSection';

const Portfolio = () => {
  const portfolioItems = Array.from({ length: 12 }, (_, i) => ({
    image: `/api/placeholder/400/300`,
    title: `Project ${i + 1}`,
    category: "Branding & Design"
  }));

  return (
    <AnimatedSection className="portfolio-section" id="portfolio" delay={0.2}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>OUR PORTFOLIO</h2>
          <div className="section-divider" />
        </motion.div>
        <div className="portfolio-grid">
          {portfolioItems.map((item, index) => (
            <PortfolioItem
              key={index}
              {...item}
              delay={index * 0.05}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Portfolio;