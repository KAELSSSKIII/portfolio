import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, Quotes } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const Testimonials = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const testimonialsRef = useRef<HTMLDivElement>(null);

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
    .fromTo(testimonialsRef.current?.children || [],
      { opacity: 0, y: 30, scale: 0.9 },
      { 
        opacity: 1, 
        y: 0, 
        scale: 1, 
        duration: 0.8, 
        stagger: 0.2, 
        ease: 'power2.out' 
      }, '-=0.5'
    );

    return () => {
      tl.kill();
    };
  }, []);

  const testimonials = [
    {
      name: "Jared Tangir",
      role: "CEO, Elevated HVAC Marketing",
      content: "Mikael has been an absolute game-changer for our agency. He built an entire automation infrastructure connecting ServiceTitan, WhatConverts, CallRail, and Google Ads across multiple HVAC clients — workflows that used to take our team hours every week now run on their own. His ability to understand both the technical side and the business logic behind each integration is rare. Mikael doesn't just build automations, he builds solutions that actually move the needle for our clients.",
      rating: 5,
      image: "/teams/JARED.jpg"
    },
    {
      name: "Sarah Johnson",
      role: "CEO, TechFlow Solutions",
      content: "Mikael transformed our manual processes into a seamless automated workflow. We've saved over 20 hours a week since the implementation. Highly recommended!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "David Chen",
      role: "Founder, StartUp Inc",
      content: "The mobile app Mikael developed for us exceeded all expectations. The attention to detail and user experience is outstanding. Our users love it!",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Emily Rodriguez",
      role: "Marketing Director, GrowthX",
      content: "Working with Mikael was a breeze. He understood our vision immediately and delivered a high-converting landing page that doubled our leads.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
    },
    {
      name: "Angela Debibi",
      role: "Founder, Peptide-Masters",
      content: "Mikael built our Peptide-Masters landing page and I couldn't be happier with the result. He took our vision for a premium health and wellness brand and turned it into a sleek, modern website that truly reflects the quality of our products. The user experience is smooth, the design is polished, and our customers consistently compliment how easy it is to navigate. Since launching, we've seen a significant boost in product inquiries and conversions. Mikael was professional, responsive, and delivered exactly what we needed. I would absolutely work with him again.",
      rating: 5,
      image: "/teams/ANGELA_DEBIBI.jpg"
    },
    {
      name: "Nazanin Mazgani, ESQ",
      role: "Attorney & Founder, Law Offices of Nazanin Mazgani",
      content: "Mikael built our entire law firm landing page from the ground up and the results have been outstanding. The design is professional, the layout is clean, and it clearly communicates everything a potential client needs to know before reaching out. Since launching the page, we've seen a noticeable increase in consultation requests. He was easy to work with, delivered on time, and truly understood how to present our services in the most compelling way. I highly recommend him to any professional looking to build a strong online presence.",
      rating: 5,
      image: "/teams/NAZANIN.jpg"
    }
  ];

  return (
    <section id="testimonials" ref={sectionRef} className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-6">
        <div ref={titleRef} className="text-center mb-16">
          <h2 className="text-4xl lg:text-6xl font-extralight mb-6">
            Client <span className="gradient-text">Stories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Don't just take my word for it. Here's what my clients have to say about working with me.
          </p>
        </div>

        <div ref={testimonialsRef} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="glass-card p-8 rounded-2xl relative group hover:bg-glass-hover transition-all duration-500"
            >
              <div className="absolute -top-4 -right-4 text-primary/20 group-hover:text-primary/40 transition-colors">
                <Quotes size={80} weight="fill" />
              </div>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-primary/50">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-foreground">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4 text-yellow-500">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} weight="fill" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed relative z-10">
                "{testimonial.content}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
