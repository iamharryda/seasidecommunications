import React from 'react';
import { motion } from 'framer-motion';

import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import WaveBackground from '../common/waveBackground';



const Hero = () => {
  return (
    <section className="hero">
      <WaveBackground />
      <div className="hero-content">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="hero-text"
        >
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            FOR ALL YOU NEED
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hero-subtitle"
          >
            Creative Experts in Communication, Online & Marketing, Public Relations, and More
          </motion.p>
        </motion.div>
        <motion.div
          className="hero-image"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
        >
          <DotLottieReact
      src="https://lottie.host/cfabf713-746f-4fb5-8d32-43abbafe8b67/0amvzMAjCc.lottie"
      loop
      autoplay
    />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;