import { ArrowDown, TrendUp } from 'phosphor-react';

const stats = [
  { value: '50+', label: 'projects delivered' },
  { value: '8 hrs', label: 'of reporting saved per client, weekly' },
  { value: '3', label: 'HVAC companies on my systems in production' },
];

const Hero = () => (
  <section id="top" className="relative overflow-hidden">
    <div className="absolute -top-60 -right-40 w-[720px] h-[720px] rounded-full pointer-events-none bg-[radial-gradient(closest-side,hsla(217,91%,60%,0.16),transparent)]" />
    <div className="relative max-w-[1200px] mx-auto px-6 pt-14 pb-12 md:pt-24 md:pb-20 lg:pt-28 lg:pb-24 grid lg:grid-cols-2 gap-14 items-center">
      <div>
        <div className="inline-flex items-center gap-2.5 pl-2.5 pr-3.5 py-1.5 rounded-full border border-[hsl(225,35%,16%)] bg-[hsl(225,45%,6%)] text-[13px] text-[hsl(215,20.2%,75%)] mb-7">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Taking new projects for 2027
        </div>
        <h1 className="text-[40px] sm:text-5xl lg:text-[68px] font-semibold leading-[1.04] tracking-[-0.035em] mb-6 [text-wrap:balance]">
          I turn your busywork into{' '}
          <span className="bg-gradient-to-br from-[hsl(217,91%,62%)] to-[hsl(271,91%,70%)] bg-clip-text text-transparent">systems that run themselves.</span>
        </h1>
        <p className="text-[17px] lg:text-[19px] leading-relaxed text-[hsl(215,20.2%,70%)] max-w-[540px] mb-9">
          AI automation &amp; full-stack developer. I connect the tools you already use — CRMs, ad platforms, forms, sheets — so leads get captured, reports get sent and nothing falls through the cracks.
        </p>
        <div className="flex flex-wrap gap-3 mb-12">
          <a href="#work" className="inline-flex items-center gap-2.5 px-6 py-[15px] rounded-xl bg-gradient-to-br from-[hsl(217,91%,58%)] to-[hsl(250,85%,62%)] text-foreground font-semibold text-[15px] hover:opacity-90 transition-opacity">
            See case studies <ArrowDown size={16} weight="bold" />
          </a>
          <a href="#contact" className="inline-flex items-center px-6 py-[15px] rounded-xl border border-[hsl(225,35%,18%)] bg-[hsl(225,45%,6%)] text-foreground font-medium text-[15px] hover:bg-[hsl(225,45%,9%)] transition-colors">
            Book a free strategy call
          </a>
        </div>
        <div className="grid grid-cols-3 gap-5 max-w-[540px] pt-7 border-t border-[hsl(225,35%,12%)]">
          {stats.map((s) => (
            <div key={s.value}>
              <div className="text-[28px] font-semibold tracking-[-0.03em]">{s.value}</div>
              <div className="text-[13px] leading-snug text-[hsl(215,20.2%,62%)] mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="relative pb-8">
        <div className="rounded-[20px] border border-[hsl(225,35%,15%)] bg-[hsl(225,45%,6%)] p-2.5 shadow-[0_30px_80px_hsla(225,84%,1%,0.7)]">
          <div className="flex items-center gap-1.5 px-1.5 pt-1 pb-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[hsl(225,25%,20%)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[hsl(225,25%,20%)]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[hsl(225,25%,20%)]" />
            <span className="ml-2.5 font-['JetBrains_Mono',monospace] text-[11px] text-[hsl(215,16%,50%)]">n8n · lead-generation-agent</span>
          </div>
          <img
            src="/lovable-uploads/88ff6d3f-2d37-48d6-bac8-de7142c35e18.png"
            alt="Lead Generation Agent workflow in n8n"
            className="w-full aspect-[16/10] object-cover rounded-xl bg-[hsl(225,40%,9%)]"
          />
        </div>
        <div className="absolute -left-3 bottom-0 flex items-center gap-3.5 px-[18px] py-3.5 rounded-[14px] bg-[hsl(225,45%,8%)] border border-[hsl(225,35%,18%)] shadow-[0_20px_40px_hsla(225,84%,1%,0.6)]">
          <span className="w-10 h-10 rounded-[10px] bg-[hsla(142,70%,45%,0.14)] text-green-400 grid place-items-center">
            <TrendUp size={20} weight="bold" />
          </span>
          <div>
            <div className="text-lg font-semibold tracking-[-0.02em]">1,000+ leads / month</div>
            <div className="text-xs text-[hsl(215,20.2%,62%)]">Lead Generation Agent · zero manual work</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
