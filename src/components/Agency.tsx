import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'phosphor-react';

gsap.registerPlugin(ScrollTrigger);

const teamMembers = [
  { name: "Jared", role: "CEO", highlight: false, photo: "/teams/JARED.jpg" },
  { name: "Rich", role: "Paid Ads Manager", highlight: false, photo: "/teams/RICH.jpg" },
  { name: "Matt", role: "Web Operations Manager", highlight: false, photo: "/teams/MATT.jpg" },
  { name: "TR", role: "SEO Manager", highlight: false, photo: "/teams/TR.jpg" },
  { name: "Jamie", role: "Social Media Strategist", highlight: false, photo: "/teams/JAMIE.jpg" },
  { name: "Gavin", role: "SEO Copy Writer", highlight: false, photo: "/teams/GAVIN.jpg" },
  { name: "Vicky", role: "Account Manager", highlight: false, photo: "/teams/VICKY.jpg" },
  { name: "Cesar", role: "Account Manager", highlight: false, photo: "/teams/CESAR.jpg" },
  { name: "Daniela", role: "Digital Strategist", highlight: false, photo: "/teams/DANIELA.jpg" },
  { name: "Royden", role: "Web Developer", highlight: false, photo: "/teams/ROYDEN.jpg" },
  { name: "Kristoffer", role: "Web Developer", highlight: false, photo: "/teams/KRISTOFFER.jpg" },
  { name: "Cami", role: "Content Writer", highlight: false, photo: "/teams/CAMI.jpg" },
  { name: "Michael", role: "Video Editor", highlight: false, photo: "/teams/MICHAEL.jpg" },
  { name: "Ron", role: "Web / Graphic Designer", highlight: false, photo: "/teams/RON.jpg" },
  { name: "Roejan", role: "Virtual Assistant", highlight: false, photo: "/teams/ROEJAN.jpg" },
  { name: "Melanie", role: "Web Developer", highlight: false, photo: "/teams/MELANIE.jpg" },
  { name: "Sarah", role: "Web Developer", highlight: false, photo: "/teams/SARAH.jpg" },
  { name: "Renso", role: "Web Developer", highlight: false, photo: "/teams/RENSO.jpg" },
  { name: "Mikael", role: "AI Automation & Integration Specialist", highlight: true, photo: "/teams/MIKAEL.jpg" },
  { name: "Xavier", role: "SEO Specialist", highlight: false, photo: "/teams/XAVIER.jpg" },
  { name: "John", role: "SEO Specialist", highlight: false, photo: "/teams/JOHN.jpg" },
  { name: "Chuck", role: "SEO Specialist", highlight: false, photo: "/teams/CHUCK.jpg" },
  { name: "Carl", role: "SEO Specialist", highlight: false, photo: "/teams/CARL.jpg" },
];

const Agency = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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
    .fromTo(gridRef.current?.children || [],
      { opacity: 0, y: 30, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.05,
        ease: 'power2.out'
      }, '-=0.5'
    );

    return () => { tl.kill(); };
  }, []);

  return (
    <section id="agency" ref={sectionRef} className="py-20 lg:py-32 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="container mx-auto px-6">
        <div ref={titleRef} className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-medium mb-6">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
            Currently Employed
          </div>
          <h2 className="text-4xl lg:text-6xl font-extralight mb-6">
            Part of a <span className="gradient-text">World-Class Team</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-4">
            As an <span className="text-primary font-medium">Automation & Integration Specialist</span> at{' '}
            <span className="text-foreground font-medium">Elevated HVAC Marketing</span>, I work alongside
            a dedicated team of 23 specialists in paid ads, SEO, web development, design, and content —
            driving growth for HVAC companies across the United States.
          </p>
          <p className="text-sm text-muted-foreground max-w-xl mx-auto">
            When you hire me, you're not just getting a freelancer — you're getting someone
            with real agency-level experience and a proven team behind them.
          </p>
        </div>

        {/* Company Banner */}
        <div className="glass-card p-6 rounded-2xl flex flex-col sm:flex-row items-center gap-4 mb-10 max-w-2xl mx-auto border border-primary/20">
          <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0">
            <img src="/teams/elevatedhvac.jpg" alt="Elevated HVAC Marketing" className="w-full h-full object-cover" />
          </div>
          <div className="text-center sm:text-left flex-1">
            <div className="text-lg font-semibold text-foreground">Elevated HVAC Marketing</div>
            <div className="text-sm text-muted-foreground">Full-Service Digital Marketing Agency for HVAC Businesses</div>
            <div className="text-xs text-muted-foreground mt-1">CEO: Jared Tangir</div>
          </div>
          <a
            href="https://elevatedhvacmarketing.com/meet-the-team/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-primary/10 border border-primary/20 text-primary text-sm font-medium hover:bg-primary/20 transition-colors flex-shrink-0"
          >
            Meet the Team <ArrowUpRight size={14} />
          </a>
        </div>

        {/* Team Grid */}
        <div ref={gridRef} className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className={`glass-card p-4 rounded-xl text-center hover:scale-105 transition-all duration-300 flex flex-col items-center gap-2 ${
                member.highlight
                  ? 'border border-primary/50 bg-primary/5 shadow-[0_0_20px_rgba(59,130,246,0.15)]'
                  : 'hover:bg-primary/5'
              }`}
            >
              {/* Avatar */}
              <div
                className={`w-12 h-12 rounded-full overflow-hidden flex-shrink-0 ${
                  member.highlight ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''
                }`}
              >
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div>
                <div className={`text-sm font-semibold leading-tight ${member.highlight ? 'text-primary' : 'text-foreground'}`}>
                  {member.name}
                  {member.highlight && (
                    <span className="ml-1 text-xs">👤</span>
                  )}
                </div>
                <div className="text-xs text-muted-foreground leading-tight mt-0.5">{member.role}</div>
              </div>
              {member.highlight && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30 font-medium">
                  That's me
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Agency;
