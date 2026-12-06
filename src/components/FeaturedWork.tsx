import { ArrowRight, PhoneIncoming, MagnifyingGlass, FileText, Handshake, CurrencyDollar } from 'phosphor-react';

const mono = "font-['JetBrains_Mono',monospace]";
const card = 'rounded-3xl border border-[hsl(225,35%,14%)] bg-[hsl(225,45%,5.5%)] overflow-hidden';
const sideCol = 'p-7 md:p-12 bg-[hsl(225,60%,3.5%)] border-t lg:border-t-0 lg:border-l border-[hsl(225,35%,12%)] flex flex-col justify-center';
const chip = 'text-xs px-2.5 py-1 rounded-full border border-[hsl(225,35%,18%)] text-[hsl(215,20.2%,68%)]';

const Tag = ({ children, green }: { children: React.ReactNode; green?: boolean }) => (
  <span className={`${mono} text-[11px] tracking-[0.06em] uppercase px-2.5 py-1 rounded-md ${green ? 'bg-[hsla(142,70%,45%,0.12)] text-green-400' : 'bg-[hsla(217,91%,60%,0.12)] text-[hsl(217,91%,72%)]'}`}>{children}</span>
);

const Row = ({ label, children, strong }: { label: string; children: React.ReactNode; strong?: boolean }) => (
  <div className="grid grid-cols-[88px_1fr] gap-3">
    <span className="text-[13px] pt-0.5 text-[hsl(215,16%,50%)]">{label}</span>
    <span className={strong ? 'text-[hsl(210,40%,96%)] font-medium' : 'text-[hsl(215,20.2%,75%)]'}>{children}</span>
  </div>
);

const flow = [
  { Icon: PhoneIncoming, step: 'New lead comes in', tools: 'CallRail · WhatConverts' },
  { Icon: MagnifyingGlass, step: 'Customer lookup', tools: 'ServiceTitan CRM' },
  { Icon: FileText, step: 'Quote estimate synced', tools: 'Make.com adapter' },
  { Icon: Handshake, step: 'Sold estimate captured', tools: 'Make.com adapter' },
  { Icon: CurrencyDollar, step: 'Revenue pushed back', tools: 'WhatConverts attribution' },
];

const featured = [
  { image: '/lovable-uploads/88ff6d3f-2d37-48d6-bac8-de7142c35e18.png', label: 'AI automation · n8n', title: 'Lead Generation Agent', summary: 'Scrapes business data with Apify, finds emails, and writes personalised outreach with OpenAI — all logged in Google Sheets.', metric: '1,000+', metricLabel: 'qualified leads generated monthly' },
  { image: '/teams/NAZPROJECT.jpg', label: 'Landing page · Law firm', title: 'Law Offices of Nazanin Mazgani', summary: 'Conversion-focused site for a California attorney: practice areas, review badges, success stats and three clear CTAs.', metric: 'More consults', metricLabel: 'noticeable increase after launch', quote: 'The results have been outstanding.', quoteBy: 'Nazanin Mazgani, ESQ', quotePhoto: '/teams/NAZANIN.jpg' },
  { image: '/lovable-uploads/Peptide-Masters.png', label: 'Web · E-commerce', title: 'Peptide-Masters', summary: 'A premium, clean storefront for a health and wellness brand, built for speed and easy product browsing.', metric: 'More sales', metricLabel: 'significant boost in inquiries & conversions', quote: 'I would absolutely work with him again.', quoteBy: 'Angela Debibi, Founder', quotePhoto: '/teams/ANGELA_DEBIBI.jpg' },
];

const FeaturedWork = () => (
  <section id="work" className="pt-20 md:pt-32 pb-12">
    <div className="max-w-[1200px] mx-auto px-6">
      <div className="flex flex-wrap justify-between items-end gap-5 mb-12">
        <div>
          <div className={`${mono} text-xs tracking-[0.1em] uppercase text-[hsl(217,91%,68%)] mb-3.5`}>Selected work</div>
          <h2 className="text-[32px] md:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] max-w-[640px] [text-wrap:balance]">Real clients, real systems, measurable results.</h2>
        </div>
        <p className="text-base text-[hsl(215,20.2%,62%)] max-w-[360px] leading-relaxed">Five projects that show what I do best. More below, filterable by type.</p>
      </div>

      {/* HVAC suite */}
      <article className={`${card} grid lg:grid-cols-2 mb-6`}>
        <div className="p-7 md:p-12">
          <div className="flex flex-wrap gap-2 mb-6"><Tag>HVAC · CRM integration</Tag><Tag green>Live in production</Tag></div>
          <h3 className="text-2xl md:text-[32px] font-semibold tracking-[-0.025em] leading-tight mb-5 [text-wrap:balance]">Closing the loop between field service and marketing for 3 HVAC companies</h3>
          <div className="grid gap-4 mb-7 text-[15px] leading-relaxed">
            <Row label="Problem">Marketing couldn't see which campaigns produced real revenue — quotes and closed deals lived only in ServiceTitan.</Row>
            <Row label="Solution">A Make.com suite that looks up customers, syncs quote and sold-estimate values, and pushes revenue back into WhatConverts.</Row>
            <Row label="Result" strong>True cost-per-acquisition and revenue per campaign — running live for AC AIR CARE, Fuller Services and SALT CO.</Row>
          </div>
          <figure className="flex gap-3.5 p-[18px] rounded-[14px] bg-[hsl(225,45%,8%)] border border-[hsl(225,35%,14%)]">
            <img src="/teams/JARED.jpg" alt="Jared Tangir" className="w-11 h-11 rounded-full object-cover flex-shrink-0" />
            <div>
              <blockquote className="text-sm leading-relaxed text-[hsl(215,20.2%,80%)] mb-2">"Workflows that used to take our team hours every week now run on their own. Mikael doesn't just build automations, he builds solutions that actually move the needle for our clients."</blockquote>
              <figcaption className="text-[13px] text-[hsl(215,16%,55%)]"><span className="text-[hsl(210,40%,96%)] font-medium">Jared Tangir</span> · CEO, Elevated HVAC Marketing</figcaption>
            </div>
          </figure>
        </div>
        <div className={`${sideCol} gap-2.5`}>
          <div className={`${mono} text-[11px] tracking-[0.1em] uppercase text-[hsl(215,16%,50%)] mb-2`}>How the data flows</div>
          {flow.map(({ Icon, step, tools }) => (
            <div key={step} className="flex items-center gap-3.5 px-4 py-3.5 rounded-xl bg-[hsl(225,45%,7%)] border border-[hsl(225,35%,14%)]">
              <span className="w-9 h-9 rounded-[9px] grid place-items-center bg-[hsla(217,91%,60%,0.12)] text-[hsl(217,91%,72%)] flex-shrink-0"><Icon size={18} /></span>
              <div className="min-w-0"><div className="text-sm font-semibold">{step}</div><div className={`${mono} text-xs text-[hsl(215,16%,55%)] mt-0.5`}>{tools}</div></div>
            </div>
          ))}
          <div className="flex flex-wrap gap-2 mt-3.5">
            {['Make.com', 'ServiceTitan', 'WhatConverts', 'CallRail'].map((t) => <span key={t} className={chip}>{t}</span>)}
          </div>
        </div>
      </article>

      {/* Unified AI Office */}
      <article className={`${card} mb-6`}>
        <div className="relative bg-black border-b border-[hsl(225,35%,12%)]">
          <img src="/lovable-uploads/ai-office-map.jpg" alt="Unified AI Office — live map of departments around a shared knowledge base" className="w-full aspect-[2/1] object-cover" />
          <div className="absolute left-4 top-4">
            <span className={`${mono} text-[11px] tracking-[0.06em] uppercase px-2.5 py-1 rounded-md bg-[hsla(225,45%,6%,0.85)] backdrop-blur text-[hsl(217,91%,72%)] border border-[hsl(225,35%,18%)]`}>AI agents · Full-stack product</span>
          </div>
        </div>
        <div className="grid lg:grid-cols-2">
          <div className="p-7 md:p-12">
            <h3 className="text-2xl md:text-[32px] font-semibold tracking-[-0.025em] leading-tight mb-4 [text-wrap:balance]">Unified AI Office — a team of AI agents for any type of business</h3>
            <p className="text-[15px] leading-relaxed text-[hsl(215,20.2%,72%)] mb-6">Every department — Sales, Marketing, Finance, HR, Support, IT, Operations, Purchasing and the Owner's Office — gets its own AI agents. They all draw on one shared knowledge base, and you watch the whole company work live on a single map.</p>
            <div className="grid gap-4 mb-7 text-[15px] leading-relaxed">
              <Row label="Agents">Each task loads the right agent, searches the knowledge base first, then drafts with OpenAI plus chat memory.</Row>
              <Row label="Control">Sensitive work waits for human approval. Owners approve or reject, and every status — in progress, waiting, returned, overdue, done — is tracked.</Row>
              <Row label="Built for" strong>SMEs that want AI doing real work across the business, with a person still in charge.</Row>
            </div>
            <div className="grid grid-cols-3 gap-4 pt-5 border-t border-[hsl(225,35%,12%)]">
              {[['9', 'AI departments'], ['1', 'shared knowledge base'], ['Live', 'status & approvals']].map(([v, l]) => (
                <div key={l}><div className="text-2xl font-semibold tracking-[-0.025em]">{v}</div><div className="text-xs text-[hsl(215,16%,55%)] mt-0.5">{l}</div></div>
              ))}
            </div>
          </div>
          <div className={`${sideCol} gap-3.5`}>
            <div className={`${mono} text-[11px] tracking-[0.1em] uppercase text-[hsl(215,16%,50%)]`}>Under the hood · n8n agent workflow</div>
            <img src="/lovable-uploads/ai-office-n8n.jpg" alt="n8n AI Agent workflow with approval branch" className="w-full aspect-[16/10] object-cover rounded-xl border border-[hsl(225,35%,14%)]" />
            <div className={`${mono} flex flex-wrap gap-1.5 items-center text-[11.5px] text-[hsl(215,20.2%,70%)]`}>
              {['Task received', 'Search knowledge base', 'AI agent', 'Needs approval?', 'Done'].map((s, i, a) => (
                <span key={s} className="flex items-center gap-1.5">{s}{i < a.length - 1 && <ArrowRight size={12} className="text-[hsl(215,16%,45%)]" />}</span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mt-1">
              {['n8n', 'OpenAI', 'AI Agent', 'Knowledge base', 'Human-in-the-loop'].map((t) => <span key={t} className={chip}>{t}</span>)}
            </div>
          </div>
        </div>
      </article>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((c) => (
          <article key={c.title} className="rounded-[20px] border border-[hsl(225,35%,14%)] bg-[hsl(225,45%,5.5%)] overflow-hidden flex flex-col">
            <img src={c.image} alt={c.title} className="w-full aspect-[16/10] object-cover object-top bg-[hsl(225,40%,9%)] border-b border-[hsl(225,35%,12%)]" />
            <div className="p-6 flex flex-col gap-3.5 flex-1">
              <span className={`${mono} text-[11px] tracking-[0.06em] uppercase text-[hsl(217,91%,72%)]`}>{c.label}</span>
              <h3 className="text-xl font-semibold tracking-[-0.02em] leading-tight">{c.title}</h3>
              <p className="text-sm leading-relaxed text-[hsl(215,20.2%,66%)]">{c.summary}</p>
              <div className="mt-auto pt-4 border-t border-[hsl(225,35%,12%)]">
                <div className="text-[22px] font-semibold tracking-[-0.025em]">{c.metric}</div>
                <div className="text-[13px] text-[hsl(215,16%,55%)] mt-0.5">{c.metricLabel}</div>
              </div>
              {c.quote && (
                <div className="flex gap-2.5 items-start text-[13px] leading-relaxed text-[hsl(215,20.2%,74%)]">
                  <img src={c.quotePhoto} alt="" className="w-7 h-7 rounded-full object-cover flex-shrink-0" />
                  <span>"{c.quote}" <span className="text-[hsl(215,16%,55%)]">— {c.quoteBy}</span></span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturedWork;
