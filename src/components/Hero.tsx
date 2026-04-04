import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowDown } from 'phosphor-react';
import FloatingOrbs from './FloatingOrbs';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const splineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.5 });

    // Animate elements in sequence
    tl.fromTo(titleRef.current,
      { opacity: 0, y: 50, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power2.out' }
    )
      .fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5'
      )
      .fromTo(ctaRef.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.7)' }, '-=0.3'
      )
      .fromTo(splineRef.current,
        { opacity: 0, x: 100 },
        { opacity: 1, x: 0, duration: 1, ease: 'power2.out' }, '-=0.8'
      );

    return () => {
      tl.kill();
    };
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <FloatingOrbs />

      <div ref={heroRef} className="container mx-auto px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            <div ref={titleRef}>
              <div className="flex items-center gap-2 mb-4 justify-center lg:justify-start">
                <span className="px-3 py-1.5 text-xs font-medium bg-primary/10 text-primary rounded-full border border-primary/20 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse flex-shrink-0"></span>
                  <span className="hidden sm:inline">Automation & Integration Specialist @ Elevated HVAC Marketing</span>
                  <span className="sm:hidden">@ Elevated HVAC Marketing</span>
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extralight mb-4 sm:mb-6 leading-tight">
                Hi, I'm{' '}
                <span className="gradient-text neon-text font-light block sm:inline">
                  MIKAEL U. TOLENTINO
                </span>
              </h1>
            </div>

            <div ref={subtitleRef}>
              <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-muted-foreground mb-3 sm:mb-4 leading-relaxed">
                AI Automation Specialist • Full Stack Developer • Mobile Application Developer
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 max-w-2xl px-2 sm:px-0">
                Transforming businesses through intelligent automation and no-code solutions.
                I create systems that work seamlessly while you focus on what matters most.
              </p>
              <div className="flex flex-wrap gap-3 sm:gap-4 justify-center lg:justify-start mb-6 sm:mb-8 px-2 sm:px-0">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span>100% Client Satisfaction</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
                  <span>50+ Projects Delivered</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
                  <span>24/7 Support Available</span>
                </div>
              </div>
            </div>

            <div ref={ctaRef} className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start px-4 sm:px-0">
              <button
                onClick={scrollToAbout}
                className="btn-neon w-full sm:w-auto"
              >
                View Case Studies
              </button>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="glass-card px-6 sm:px-8 py-3 sm:py-4 rounded-xl font-medium text-foreground hover:text-primary transition-all duration-300 hover:scale-105 w-full sm:w-auto"
              >
                Book a Free Strategy Call
              </button>
            </div>
            <p className="text-xs text-muted-foreground mt-4 text-center lg:text-left">
              * Limited spots available for new clients this month
            </p>
          </div>

          {/* Right Content - Spline 3D */}
          <div ref={splineRef} className="relative hidden lg:block lg:h-[600px]">
            <iframe
              src='https://my.spline.design/robotfollowcursorforlandingpage-8PpQOYpCQ5Gd1H8U9nBe5t1O/'
              frameBorder='0'
              width='100%'
              height='100%'
              className="rounded-2xl"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown size={24} className="text-muted-foreground" />
      </div>
    </section>
  );
};

export default Hero;