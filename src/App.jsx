import React from 'react';
import ProgressBar from './components/common/ProgressBar';
import Navbar from './components/navigation/Navbar';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Services from './components/sections/Services';
import Portfolio from './components/sections/Portfolio';
import Clients from './components/sections/Clients';
import Team from './components/sections/Team';
import Contact from './components/sections/Contact';
import Footer from './components/sections/Footer';
import './styles/seaside.css';

function App() {
  return (
    <div className="seaside-app">
      <ProgressBar />
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Portfolio />
      <Clients />
      <Team />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;