import { FlowArrow, PlugsConnected, Browser, Check } from 'phosphor-react';

const mono = "font-['JetBrains_Mono',monospace]";

const services = [
  { Icon: FlowArrow, title: 'Automation & AI workflows', desc: 'Replace repetitive tasks with workflows that run on their own, with AI where it actually helps.', items: ['Lead capture & enrichment', 'AI content & document handling', 'Task, file & data-entry automation'], tools: 'n8n · Make.com · Zapier · OpenAI' },
  { Icon: PlugsConnected, title: 'CRM & ads integrations', desc: 'Connect your CRM, call tracking and ad platforms so every dollar is attributed correctly.', items: ['ServiceTitan ↔ WhatConverts sync', 'Google Ads & LSA reporting', 'Automated weekly client reports'], tools: 'ServiceTitan · CallRail · Google Ads' },
  { Icon: Browser, title: 'Websites & web apps', desc: 'Fast, conversion-focused landing pages and apps for service businesses and brands.', items: ['Landing pages that convert', 'Booking & reservation systems', 'Web apps on Supabase'], tools: 'React · Supabase · Lovable' },
];

const steps = [
  { n: '01', title: 'Free automation audit', text: "We map where your team loses hours every week and what's worth automating first." },
  { n: '02', title: 'Build in 1–2 weeks', text: 'Most automations are deployed within one to two weeks, tested on your real data.' },
  { n: '03', title: 'Support & improve', text: 'I monitor, maintain and extend what we ship so it keeps performing.' },
];

const Services = () => (
  <section id="services" className="py-20 md:py-32 bg-[hsl(225,60%,3.5%)] border-y border-[hsl(225,35%,10%)]">
    <div className="max-w-[1200px] mx-auto px-6">
      <div className={`${mono} text-xs tracking-[0.1em] uppercase text-[hsl(217,91%,68%)] mb-3.5`}>Services</div>
      <h2 className="text-[32px] md:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] max-w-[720px] mb-12">Three ways I can help your business.</h2>
      <div className="grid md:grid-cols-3 gap-5 mb-16">
        {services.map(({ Icon, title, desc, items, tools }) => (
          <div key={title} className="p-7 rounded-[20px] border border-[hsl(225,35%,14%)] bg-[hsl(225,45%,5.5%)] flex flex-col gap-4">
            <span className="w-11 h-11 rounded-xl grid place-items-center bg-[hsla(217,91%,60%,0.12)] text-[hsl(217,91%,72%)]"><Icon size={22} /></span>
            <h3 className="text-xl font-semibold tracking-[-0.02em]">{title}</h3>
            <p className="text-[15px] leading-relaxed text-[hsl(215,20.2%,66%)]">{desc}</p>
            <div className="flex flex-col gap-2.5 pt-4 border-t border-[hsl(225,35%,12%)]">
              {items.map((i) => (
                <div key={i} className="flex gap-2.5 items-center text-sm text-[hsl(215,20.2%,78%)]"><Check size={13} weight="bold" className="text-[hsl(217,91%,68%)]" />{i}</div>
              ))}
            </div>
            <div className={`${mono} mt-auto pt-2 text-[11.5px] text-[hsl(215,16%,52%)]`}>{tools}</div>
          </div>
        ))}
      </div>
      <div className="grid md:grid-cols-3 rounded-[20px] border border-[hsl(225,35%,14%)] overflow-hidden">
        {steps.map((s, i) => (
          <div key={s.n} className={`p-7 ${i < 2 ? 'border-b md:border-b-0 md:border-r border-[hsl(225,35%,12%)]' : ''}`}>
            <div className={`${mono} text-xs text-[hsl(217,91%,68%)] mb-3`}>{s.n}</div>
            <div className="text-[17px] font-semibold mb-2">{s.title}</div>
            <p className="text-sm leading-relaxed text-[hsl(215,20.2%,62%)]">{s.text}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
