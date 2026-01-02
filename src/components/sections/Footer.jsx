import React from 'react';
import { motion } from 'framer-motion';

const Footer = () => {
  const socialLinks = ['Facebook', 'Twitter', 'LinkedIn', 'Instagram'];

  return (
    <motion.footer
      className="footer"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="container">
        <div className="footer-content">
          <motion.div
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <img 
              src="https://i.ibb.co/4RsPZfMQ/Whats-App-Image-2025-12-25-at-20-28-20.jpg" 
              alt="Seaside Communications" 
              className="footer-logo" 
            />
          </motion.div>
          <div className="social-links">
            {socialLinks.map((social, i) => (
              <motion.a
                key={social}
                href="#"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5, color: '#F5A623' }}
              >
                {social}
              </motion.a>
            ))}
          </div>
          <p className="copyright">© 2024 Seaside Communications. All rights reserved.</p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;