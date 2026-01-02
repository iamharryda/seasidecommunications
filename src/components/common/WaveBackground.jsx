import React from 'react';
import { motion } from 'framer-motion';

const WaveBackground = () => (
  <div className="wave-container">
    <svg 
      viewBox="0 0 1200 120" 
      preserveAspectRatio="none" 
      className="wave"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.path
        d="M0,50 C300,100 600,0 1200,50 L1200,120 L0,120 Z"
        animate={{
          d: [
            "M0,50 C300,100 600,0 1200,50 L1200,120 L0,120 Z",
            "M0,50 C300,0 600,100 1200,50 L1200,120 L0,120 Z",
            "M0,50 C300,100 600,0 1200,50 L1200,120 L0,120 Z"
          ]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
    </svg>
  </div>
);

export default WaveBackground;