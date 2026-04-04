import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Robot,
  Lightning,
  ChartLineUp,
  Code,
  PuzzlePiece,
  Lock,
  Clock,
  Headset
} from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const Services = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });

    tl.fromTo(titleRef.current,
      { opacity: 0, y: 50, filter: 'blur(10px)' },
      { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, ease: 'power2.out' }
    )
      .fromTo(servicesRef.current?.children || [],
        { opacity: 0, y: 30, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out'
        }, '-=0.5'
      );

    return () => {
      tl.kill();
    };
  }, []);

  const services = [
    {
      icon: Robot,
      title: 'AI-Powered Automation',
      description: 'Intelligent automation systems that learn and adapt to your business processes, reducing manual work by up to 90%.',
      features: ['Custom AI workflows', 'Machine learning integration', 'Predictive analytics'],
      popular: true
    },
    {
      icon: Lightning,
      title: 'No-Code Solutions',
      description: 'Rapid deployment of automation solutions without complex coding. Get your automation up and running in days, not months.',
      features: ['Visual workflow builder', 'Pre-built templates', 'Quick deployment'],
      popular: true
    },
    {
      icon: ChartLineUp,
      title: 'Process Optimization',
      description: 'Analyze and optimize your existing workflows to eliminate bottlenecks and increase efficiency across your organization.',
      features: ['Process analysis', 'Efficiency audits', 'Performance metrics']
    },
    {
      icon: Code,
      title: 'Custom Development',
      description: 'Tailored web applications and landing pages built with modern technologies for maximum performance and scalability.',
      features: ['React & TypeScript', 'Modern frameworks', 'Responsive design']
    },
    {
      icon: PuzzlePiece,
      title: 'System Integration',
      description: 'Seamlessly connect your existing tools and platforms to create unified workflows that work across all your systems.',
      features: ['API integration', 'Multi-platform sync', 'Real-time data flow']
    },
    {
      icon: Lock,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security and 99.9% uptime guarantee. Your data and workflows are protected with the highest standards.',
      features: ['Data encryption', 'Backup systems', '24/7 monitoring']
    },
    {
      icon: Clock,
      title: 'Fast Turnaround',
      description: 'Quick project delivery without compromising quality. Most automations are deployed within 1-2 weeks.',
      features: ['Rapid prototyping', 'Agile methodology', 'Quick iterations']
    },
    {
      icon: Headset,
      title: 'Ongoing Support',
      description: 'Comprehensive support and maintenance to ensure your automations continue to perform optimally over time.',
      features: ['24/7 support', 'Regular updates', 'Performance monitoring']
    }
  ];

  return (
    <section id="services" ref={sectionRef} className="py-20 lg:py-32 bg-gradient-to-b from-background to-background/50">
      <div className="container mx-auto px-6">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-extralight mb-6">
            My <span className="gradient-text">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive automation solutions designed to transform your business operations
            and drive measurable results.
          </p>
        </div>

        <div ref={servicesRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className={`glass-card p-6 rounded-2xl hover:scale-105 transition-all duration-500 group cursor-pointer relative ${service.popular ? 'border-primary/50 shadow-neon' : ''}`}
              >
                {service.popular && (
                  <div className="absolute -top-3 right-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full shadow-lg">
                    POPULAR
                  </div>
                )}
                <div className="mb-4">
                  <div className="p-3 glass-card rounded-xl inline-block mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon size={28} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-xs text-muted-foreground">
                      <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="glass-card p-8 rounded-2xl max-w-3xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-light mb-4">
              Ready to <span className="gradient-text">Transform</span> Your Business?
            </h3>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Stop wasting time on repetitive tasks. Let's identify where you can save 20+ hours a week.
              Claim your free automation audit today.
            </p>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-neon inline-flex items-center gap-2"
            >
              Get Your Free Audit
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;

