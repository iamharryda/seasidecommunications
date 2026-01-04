import React from 'react';
import { motion } from 'framer-motion';
import ServiceCard from '../cards/ServiceCard';

import AnimatedSection from '../common/AnimatedSection';
import { servicesData } from '../../data/ServicesData';

const Services = () => {
  return (
    <AnimatedSection className="services-section" id="services" delay={0.2}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>OUR SERVICES</h2>
          <div className="section-divider" />
        </motion.div>
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Consultancy</h2>
        </motion.div>
        <div className="services-grid">
          {servicesData.map((service, index) => (
            <ServiceCard
              key={index}
              {...service}
              delay={index * 0.1}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
};

export default Services;