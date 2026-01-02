import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = ['About', 'Project Datasheet','Publications', 'Services', 'Portfolio','Clients', 'Team', 'Contact', 'Careers'];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="navbar"
    >
      <div className="nav-container">
        <motion.div
          className="logo-container"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        >
          <img 
            src="https://i.ibb.co/4RsPZfMQ/Whats-App-Image-2025-12-25-at-20-28-20.jpg" 
            alt="Seaside Communications" 
            className="logo" 
          />
        </motion.div>
        
        {/* Desktop Navigation */}
        <div className="nav-links desktop-nav">
          {navItems.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 * i }}
              whileHover={{ y: -3, color: '#F5A623' }}
              className="nav-link"
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <motion.button
          className="mobile-menu-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          whileTap={{ scale: 0.9 }}
        >
          <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
          <span className={`hamburger ${mobileMenuOpen ? 'open' : ''}`}></span>
        </motion.button>
      </div>

      {/* Mobile Navigation Menu */}
      <motion.div
        className="mobile-nav"
        initial={{ height: 0, opacity: 0 }}
        animate={{ 
          height: mobileMenuOpen ? 'auto' : 0,
          opacity: mobileMenuOpen ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
      >
        <div className="mobile-nav-links">
          {navItems.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ x: -20, opacity: 0 }}
              animate={mobileMenuOpen ? { x: 0, opacity: 1 } : { x: -20, opacity: 0 }}
              transition={{ duration: 0.3, delay: i * 0.1 }}
              className="mobile-nav-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {item}
            </motion.a>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  );
};

export default Navbar;