import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });

    tl.fromTo(imageRef.current,
      { opacity: 0, x: -50, rotateY: 15 },
      { opacity: 1, x: 0, rotateY: 0, duration: 1, ease: 'power2.out' }
    )
    .fromTo(contentRef.current,
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.5'
    )
    .fromTo(skillsRef.current?.children || [],
      { opacity: 0, y: 20, scale: 0.8 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 0.6, 
        stagger: 0.1, 
        ease: 'back.out(1.7)' 
      }, '-=0.3'
    );

    return () => {
      tl.kill();
    };
  }, []);

  const skills = [
    { name: 'AI Automation', icon: '🤖' },
    { name: 'No-Code', icon: '⚡' },
    { name: 'Process Optimization', icon: '🔄' },
    { name: 'Workflow Design', icon: '📊' },
    { name: 'Integration', icon: '🔗' },
    { name: 'Analytics', icon: '📈' }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-20 lg:py-32">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Profile Image */}
          <div ref={imageRef} className="relative order-first lg:order-first">
            <div className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 mx-auto lg:mx-0">
              <div className="absolute inset-0 rounded-full bg-gradient-primary blur-2xl opacity-30 animate-pulse-glow"></div>
              <div className="relative glass-card p-2 rounded-full">
                <img 
                  src="/lovable-uploads/6f742785-c181-483d-bd39-718137f2a465.png"
                  alt="Mikael Tolentino"
                  className="w-full h-full object-cover rounded-full"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Content */}
          <div ref={contentRef} className="text-center lg:text-left order-last lg:order-last">
            <h2 className="text-3xl sm:text-4xl lg:text-6xl font-extralight mb-4 sm:mb-6">
              About <span className="gradient-text">Me</span>
            </h2>
            
            <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed px-2 sm:px-0">
              I'm a passionate AI Automation Specialist, Full Stack Developer, and Mobile Application Developer 
              who believes in the power of intelligent systems to transform how businesses operate. With expertise 
              in no-code solutions, process optimization, full-stack development, and mobile app creation, I help 
              companies streamline their operations, reduce costs by up to 80%, and unlock their full potential 
              through strategic automation and cutting-edge software solutions.
            </p>
            
            <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed px-2 sm:px-0">
              My approach combines cutting-edge technology with practical business solutions, ensuring
              that every automation project delivers measurable results and sustainable growth. Currently
              specializing in HVAC service business automation at Elevated HVAC Marketing, building
              integrations between ServiceTitan, WhatConverts, CallRail, and Google Ads platforms for
              HVAC companies across the US.
            </p>

            {/* Key Achievements */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 sm:mb-8 px-2 sm:px-0">
              <div className="glass-card p-4 rounded-xl text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">50+</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Projects Completed</div>
              </div>
              <div className="glass-card p-4 rounded-xl text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">100%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="glass-card p-4 rounded-xl text-center">
                <div className="text-2xl sm:text-3xl font-bold gradient-text mb-1">80%</div>
                <div className="text-xs sm:text-sm text-muted-foreground">Time Saved</div>
              </div>
            </div>

            {/* Current Role */}
            <div className="glass-card p-4 rounded-xl flex items-center gap-4 mb-6 sm:mb-8 px-4 sm:px-4">
              <div className="text-2xl flex-shrink-0">🏢</div>
              <div className="text-left">
                <div className="text-sm font-semibold text-foreground">Automation & Integration Specialist</div>
                <a
                  href="https://elevatedhvacmarketing.com/meet-the-team/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline"
                >
                  Elevated HVAC Marketing — Team led by Jared Tangir (CEO)
                </a>
              </div>
            </div>

            {/* Skills Grid */}
            <div ref={skillsRef} className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 px-2 sm:px-0">
              {skills.map((skill, index) => (
                <div 
                  key={index}
                  className="glass-card p-3 sm:p-4 rounded-xl text-center hover:scale-105 transition-transform duration-300"
                >
                  <div className="text-xl sm:text-2xl mb-2">{skill.icon}</div>
                  <div className="text-xs sm:text-sm font-medium text-foreground">{skill.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;