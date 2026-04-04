import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GithubLogo, LinkedinLogo, EnvelopeSimple, Heart } from 'phosphor-react';
import { Briefcase } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate footer on scroll
    gsap.fromTo(footerRef.current,
      { opacity: 0, y: 60, filter: 'blur(10px)' },
      {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Animate floating particles
    const particles = particlesRef.current?.children;
    if (particles) {
      Array.from(particles).forEach((particle, index) => {
        gsap.to(particle, {
          y: -15,
          duration: 3 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: 'power1.inOut',
          delay: index * 0.5
        });
      });
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  const socialLinks = [
    { icon: GithubLogo, href: 'https://github.com', color: 'hover:text-neon-blue' },
    { icon: LinkedinLogo, href: 'https://linkedin.com', color: 'hover:text-neon-cyan' },
    { icon: Briefcase, href: 'https://www.upwork.com/freelancers/~01c65df01ddb1b2707?mp_source=share', color: 'hover:text-neon-green' },
    { icon: EnvelopeSimple, href: 'mailto:mikaelgwapzi25@gmail.com', color: 'hover:text-neon-purple' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer ref={footerRef} className="relative py-16 overflow-hidden">
      {/* Floating Particles Background */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 left-10 w-2 h-2 bg-neon-blue/40 rounded-full blur-sm" />
        <div className="absolute top-20 right-20 w-3 h-3 bg-neon-purple/30 rounded-full blur-sm" />
        <div className="absolute bottom-20 left-1/4 w-2 h-2 bg-neon-cyan/40 rounded-full blur-sm" />
        <div className="absolute bottom-10 right-1/3 w-3 h-3 bg-neon-pink/30 rounded-full blur-sm" />
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-neon-blue/20 rounded-full blur-sm" />
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-neon-purple/50 rounded-full blur-sm" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 mb-8 sm:mb-10 md:mb-12">
          {/* Brand Section */}
          <div className="text-center sm:text-left md:text-left col-span-1 sm:col-span-2 md:col-span-1">
            <h3 className="text-2xl sm:text-3xl font-bold gradient-text mb-3 sm:mb-4">MT</h3>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-sm mx-auto sm:mx-0">
              Transforming businesses through intelligent automation and innovative no-code solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div className="text-center sm:text-center md:text-center">
            <h4 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">Quick Links</h4>
            <div className="space-y-2">
              {quickLinks.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  className="block text-muted-foreground hover:text-primary transition-colors duration-300 text-sm mx-auto"
                >
                  {link.name}
                </button>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="text-center sm:text-center md:text-right">
            <h4 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">Connect</h4>
            <div className="space-y-2 text-sm text-muted-foreground mb-4 sm:mb-6">
              <p className="break-all sm:break-normal">mikaelgwapzi25@gmail.com</p>
              <p>Philippines</p>
            </div>

            {/* Social Links */}
            <div className="flex justify-center md:justify-end flex-wrap gap-3 sm:gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 glass-card rounded-lg text-muted-foreground ${social.color} transition-all duration-300 hover:scale-110 flex-shrink-0`}
                >
                  <social.icon size={18} className="sm:w-5 sm:h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border pt-6 sm:pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-3 sm:space-y-0 text-center sm:text-left">
            <p className="text-xs sm:text-sm text-muted-foreground">
              © {new Date().getFullYear()} Mikael Tolentino. All rights reserved.
            </p>

            <div className="flex items-center space-x-1 sm:space-x-2 text-xs sm:text-sm text-muted-foreground">
              <span>Made with</span>
              <Heart size={14} className="sm:w-4 sm:h-4 text-red-500 animate-pulse" />
              <span>using React & GSAP</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;