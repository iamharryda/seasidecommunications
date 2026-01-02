import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ServiceCard = ({ title, description, icon, delay }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: -10, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="service-card"
    >
      <motion.div
        className="service-icon"
        animate={{ rotate: isHovered ? 360 : 0 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
      >
        <div className="icon-wrapper">
          {icon}
        </div>
      </motion.div>
      <h3>{title}</h3>
      <p>{description}</p>
      <motion.div
        className="card-shine"
        animate={{ x: isHovered ? "100%" : "-100%" }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  );
};

export default ServiceCard;