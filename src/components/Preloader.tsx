import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

interface PreloaderProps {
  onComplete: () => void;
}

const Preloader = ({ onComplete }: PreloaderProps) => {
  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate text fade in
    tl.fromTo(textRef.current, 
      { opacity: 0, y: 50, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power2.out' }
    );

    // Animate progress bar
    tl.fromTo(progressBarRef.current,
      { width: '0%' },
      { 
        width: '100%', 
        duration: 2, 
        ease: 'power2.out',
        onComplete: () => {
          // Fade out preloader
          gsap.to(preloaderRef.current, {
            opacity: 0,
            scale: 0.9,
            duration: 1,
            ease: 'power2.inOut',
            onComplete: () => {
              onComplete();
            }
          });
        }
      }
    );

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  return (
    <div 
      ref={preloaderRef}
      className="preloader"
    >
      <div className="text-center">
        <div 
          ref={textRef}
          className="mb-8"
        >
          <h1 className="text-6xl md:text-8xl font-extralight gradient-text mb-4">
            MIKAEL TOLENTINO
          </h1>
          <p className="text-xl text-muted-foreground font-light">
            AI Automation Specialist • Full Stack Developer • Mobile Application Developer
          </p>
        </div>
        
        <div className="w-80 h-1 bg-border rounded-full mx-auto overflow-hidden">
          <div 
            ref={progressBarRef}
            className="progress-bar h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Preloader;