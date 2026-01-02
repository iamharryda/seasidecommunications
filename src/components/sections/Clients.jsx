import React from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '../common/animatedSection';


const Clients = () => {
  return (
    <AnimatedSection className="clients-section" id="clients" delay={0.2}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>OUR CLIENTS</h2>
          <div className="section-divider" />
        </motion.div>
        <motion.div
          className="coming-soon-box"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          whileHover={{ scale: 1.02 }}
        >
          <motion.h3
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            Coming Soon
          </motion.h3>
          <p>We're curating our impressive client portfolio. Stay tuned!</p>
        </motion.div>
      </div>
    </AnimatedSection>
  );
};

export default Clients;