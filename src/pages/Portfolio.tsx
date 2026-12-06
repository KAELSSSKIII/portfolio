import { useState, useEffect } from 'react';
import Preloader from '../components/Preloader';
import Navigation from '../components/Navigation';
import Hero from '../components/Hero';
import ProofStrip from '../components/ProofStrip';
import FeaturedWork from '../components/FeaturedWork';
import Projects from '../components/Projects';
import Services from '../components/Services';
import About from '../components/About';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

const Portfolio = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.style.overflow = loading ? 'hidden' : 'auto';
    return () => { document.body.style.overflow = 'auto'; };
  }, [loading]);

  return (
    <div className="relative">
      {loading && <Preloader onComplete={() => setLoading(false)} />}
      <div className={`font-normal bg-background transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <Navigation />
        <main>
          <Hero />
          <ProofStrip />
          <FeaturedWork />
          <Projects />
          <Services />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Portfolio;
