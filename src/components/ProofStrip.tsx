const clients = ['AC AIR CARE', 'Fuller Services', 'SALT CO', 'Kinder in the Keys', 'We Love Junk', 'Non-Stop A/C', 'Peptide-Masters', 'Law Offices of N. Mazgani'];

const ProofStrip = () => (
  <section className="border-y border-[hsl(225,35%,10%)] bg-[hsl(225,60%,3.5%)]">
    <div className="max-w-[1200px] mx-auto p-6 flex flex-wrap items-center gap-x-8 gap-y-3.5">
      <span className="font-['JetBrains_Mono',monospace] text-[11px] tracking-[0.1em] uppercase text-[hsl(215,16%,50%)]">Systems built for</span>
      <div className="flex flex-wrap gap-x-7 gap-y-2.5 text-[15px] font-semibold text-[hsl(215,20.2%,68%)]">
        {clients.map((c) => <span key={c}>{c}</span>)}
      </div>
    </div>
  </section>
);

export default ProofStrip;
