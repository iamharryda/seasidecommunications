import React from 'react';
import { motion } from 'framer-motion';
import AnimatedSection from '../common/AnimatedSection';


const About = () => {
  return (
    <AnimatedSection className="about-section" id="about" delay={0.2}>
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="about-title-box">
            <h2>ABOUT US</h2>
          </div>
          <div className="section-divider" />
        </motion.div>
        
        <div className="about-content-wrapper">
          <motion.div
            className="about-column"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h3 className="about-column-title">WHO</h3>
            <p>
              Seaside Communications is a national communications consultancy that creates impact through clear messaging and strong stakeholder engagement. We focus on understanding our clients’ goals and designing practical communication strategies that deliver results.

We bring together strategy, creativity, and implementation in one team. Our services include media planning and buying, TVC production, talk show engagement, and campaign implementation. We have strong experience in social and behavior change communication, community engagement, visibility, and branding.

Our in-house ICT team develops digital tools and software solutions to support communication goals. Seaside Communications is experienced in media engagement, awareness campaigns, edutainment, advocacy, and knowledge management—ensuring effective communication from planning to execution.

            </p>
          </motion.div>

          <motion.div
            className="about-column"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="about-column-title">HOW</h3>
            <p>
              Since 2024, Seaside Communications has delivered strategic, research-led communication solutions developed in close collaboration with our clients. We begin with in-depth analysis to define communication objectives, prioritize target audiences, and craft clear, impactful messages.

Our 360-degree communication approach integrates traditional and digital media to ensure consistent and effective outreach across all relevant channels. By leveraging print, broadcast, and social media platforms, we maximize reach and engagement among key stakeholders.

We continuously assess the performance of our communication strategies to ensure measurable impact and sustained results.
            </p>
          </motion.div>
        </div>
      </div>
    </AnimatedSection>
  );
};

export default About;