import { ArrowUpRight } from 'phosphor-react';

const mono = "font-['JetBrains_Mono',monospace]";
const tools = ['n8n', 'Make.com', 'Zapier', 'OpenAI', 'Supabase', 'Lovable', 'React', 'ServiceTitan', 'WhatConverts', 'CallRail', 'Google Ads', 'Asana', 'ClickUp', 'Slack'];

const About = () => (
  <section id="about" className="py-20 md:py-32">
    <div className="max-w-[1200px] mx-auto px-6 grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
      <img
        src="/lovable-uploads/6f742785-c181-483d-bd39-718137f2a465.png"
        alt="Mikael Tolentino"
        className="w-full max-w-[440px] aspect-square object-cover rounded-3xl border border-[hsl(225,35%,15%)]"
      />
      <div>
        <div className={`${mono} text-xs tracking-[0.1em] uppercase text-[hsl(217,91%,68%)] mb-3.5`}>About</div>
        <h2 className="text-[32px] md:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] mb-6">Hi, I'm Mikael.</h2>
        <p className="text-[17px] leading-[1.7] text-[hsl(215,20.2%,72%)] mb-4">I'm an AI automation specialist and full-stack developer based in the Philippines. I combine no-code platforms with custom code to build systems that deliver measurable results — not just clever workflows.</p>
        <p className="text-[17px] leading-[1.7] text-[hsl(215,20.2%,72%)] mb-8">Day to day, I build integrations between ServiceTitan, WhatConverts, CallRail and Google Ads for HVAC companies across the US. On the side, I design and ship landing pages and web apps for brands and professional firms.</p>
        <a href="https://elevatedhvacmarketing.com/meet-the-team/" target="_blank" rel="noopener noreferrer"
          className="flex items-center gap-4 p-[18px] rounded-2xl border border-[hsl(225,35%,14%)] bg-[hsl(225,45%,5.5%)] mb-8 text-foreground hover:border-[hsl(217,60%,35%)] transition-colors">
          <img src="/teams/elevatedhvac.jpg" alt="Elevated HVAC Marketing" className="w-12 h-12 rounded-[10px] object-cover flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-[15px] font-semibold">Automation &amp; Integration Specialist</div>
            <div className="text-[13px] leading-normal text-[hsl(215,20.2%,62%)]">Elevated HVAC Marketing — a 23-person agency serving HVAC companies across the US</div>
          </div>
          <ArrowUpRight size={18} className="text-[hsl(215,16%,55%)]" />
        </a>
        <div className="text-[13px] text-[hsl(215,16%,52%)] mb-3">Tools I work with most</div>
        <div className="flex flex-wrap gap-2">
          {tools.map((t) => (
            <span key={t} className={`${mono} text-xs px-[11px] py-1.5 rounded-lg bg-[hsl(225,45%,6.5%)] border border-[hsl(225,35%,14%)] text-[hsl(215,20.2%,78%)]`}>{t}</span>
          ))}
          <span className={`${mono} text-xs px-[11px] py-1.5 text-[hsl(215,16%,52%)]`}>+ 25 more</span>
        </div>
      </div>
    </div>
  </section>
);

export default About;
