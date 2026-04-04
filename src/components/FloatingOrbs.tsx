import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const FloatingOrbs = () => {
  const orbsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Animate floating orbs
    orbsRef.current.forEach((orb, index) => {
      if (orb) {
        gsap.to(orb, {
          y: -20,
          duration: 3 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
          delay: index * 0.3
        });
      }
    });
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Large orb - top right */}
      <div 
        ref={el => orbsRef.current[0] = el}
        className="absolute top-20 right-20 w-32 h-32 rounded-full bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 blur-xl float"
      />
      
      {/* Medium orb - left center */}
      <div 
        ref={el => orbsRef.current[1] = el}
        className="absolute top-1/2 left-10 w-24 h-24 rounded-full bg-gradient-to-r from-neon-cyan/20 to-neon-pink/20 blur-lg float-delayed"
      />
      
      {/* Small orb - bottom right */}
      <div 
        ref={el => orbsRef.current[2] = el}
        className="absolute bottom-32 right-32 w-16 h-16 rounded-full bg-gradient-to-r from-neon-purple/30 to-neon-blue/30 blur-md float"
      />
      
      {/* Tiny orb - top left */}
      <div 
        ref={el => orbsRef.current[3] = el}
        className="absolute top-40 left-1/4 w-12 h-12 rounded-full bg-gradient-to-r from-neon-pink/25 to-neon-cyan/25 blur-sm float-delayed"
      />
      
      {/* Extra small orbs */}
      <div 
        ref={el => orbsRef.current[4] = el}
        className="absolute bottom-1/4 left-1/3 w-8 h-8 rounded-full bg-neon-blue/20 blur-sm float"
      />
      
      <div 
        ref={el => orbsRef.current[5] = el}
        className="absolute top-1/3 right-1/4 w-6 h-6 rounded-full bg-neon-purple/30 blur-sm float-delayed"
      />
    </div>
  );
};

export default FloatingOrbs;