import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, CaretDown } from 'phosphor-react';
import { projects, CATEGORIES, CAT_LABEL, FEATURED_TITLES, type Project, type Category } from '../data/projects';

const INITIAL = 6;
const mono = "font-['JetBrains_Mono',monospace]";

const Projects = () => {
  const [cat, setCat] = useState<Category | 'all'>('all');
  const [showAll, setShowAll] = useState(false);
  const [sel, setSel] = useState<Project | null>(null);

  const rest = useMemo(() => projects.filter((p) => !FEATURED_TITLES.includes(p.title)), []);
  const filtered = cat === 'all' ? rest : rest.filter((p) => p.cat === cat);
  const visible = showAll ? filtered : filtered.slice(0, INITIAL);

  useEffect(() => {
    if (!sel) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSel(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [sel]);

  return (
    <section id="projects" className="pt-12 pb-20 md:pb-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="flex flex-wrap justify-between items-center gap-5 mb-7">
          <h3 className="text-2xl font-semibold tracking-[-0.02em]">More projects <span className="text-[hsl(215,16%,50%)] font-normal">({rest.length})</span></h3>
          <div className="flex flex-wrap gap-1.5 p-1 rounded-xl bg-[hsl(225,45%,5.5%)] border border-[hsl(225,35%,13%)]">
            {CATEGORIES.map(([k, label]) => {
              const count = k === 'all' ? rest.length : rest.filter((p) => p.cat === k).length;
              const on = cat === k;
              return (
                <button key={k} onClick={() => { setCat(k); setShowAll(false); }}
                  className={`px-3.5 py-2 rounded-[9px] text-[13px] font-medium flex gap-1.5 items-center transition-colors ${on ? 'bg-[hsl(225,35%,16%)] text-foreground' : 'text-[hsl(215,16%,58%)] hover:text-foreground'}`}>
                  {label}<span className="text-[11px] opacity-60">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visible.map((p) => (
            <button key={p.title} onClick={() => setSel(p)}
              className="text-left rounded-2xl border border-[hsl(225,35%,13%)] bg-[hsl(225,45%,5.5%)] overflow-hidden flex flex-col hover:border-[hsl(217,60%,35%)] hover:bg-[hsl(225,45%,7%)] transition-colors">
              <img src={p.image} alt="" loading="lazy" className="w-full aspect-video object-cover bg-[hsl(225,40%,9%)]" />
              <div className="px-5 pt-[18px] pb-5 flex flex-col gap-2 flex-1 w-full">
                <span className={`${mono} text-[10.5px] tracking-[0.08em] uppercase text-[hsl(215,16%,52%)]`}>{CAT_LABEL[p.cat]}</span>
                <span className="text-base font-semibold tracking-[-0.015em] leading-snug text-foreground">{p.short}</span>
                <span className="text-sm leading-normal text-[hsl(142,60%,62%)] flex gap-1.5 items-baseline"><ArrowUpRight size={12} weight="bold" />{p.outcome}</span>
                <span className="mt-auto pt-2.5 text-xs text-[hsl(215,16%,52%)]">{p.tech.slice(0, 3).join(' · ')}</span>
              </div>
            </button>
          ))}
        </div>

        {!showAll && filtered.length > INITIAL && (
          <div className="flex justify-center mt-8">
            <button onClick={() => setShowAll(true)} className="px-[22px] py-[13px] rounded-xl border border-[hsl(225,35%,18%)] bg-[hsl(225,45%,6%)] text-sm font-medium flex gap-2 items-center hover:bg-[hsl(225,45%,9%)] transition-colors">
              Show all {filtered.length} projects <CaretDown size={14} />
            </button>
          </div>
        )}
      </div>

      {sel && (
        <div onClick={() => setSel(null)} className="fixed inset-0 z-[60] bg-[hsla(222,87%,2%,0.78)] backdrop-blur-sm flex items-center justify-center p-5">
          <div onClick={(e) => e.stopPropagation()} className="w-full max-w-[640px] max-h-[90vh] overflow-auto rounded-[20px] bg-[hsl(225,45%,6%)] border border-[hsl(225,35%,16%)]">
            <img src={sel.image} alt="" className="w-full aspect-[2/1] object-cover" />
            <div className="p-7 flex flex-col gap-3.5">
              <span className={`${mono} text-[11px] tracking-[0.08em] uppercase text-[hsl(217,91%,72%)]`}>{CAT_LABEL[sel.cat]}</span>
              <h3 className="text-2xl font-semibold tracking-[-0.02em] leading-tight">{sel.short}</h3>
              <div className="text-[15px] text-[hsl(142,60%,62%)] font-medium">{sel.outcome}</div>
              <p className="text-[15px] leading-relaxed text-[hsl(215,20.2%,72%)]">{sel.description}</p>
              <div className="flex flex-wrap gap-2">
                {sel.tech.map((t) => <span key={t} className="text-xs px-2.5 py-1 rounded-full border border-[hsl(225,35%,18%)] text-[hsl(215,20.2%,72%)]">{t}</span>)}
              </div>
              <div className="flex flex-wrap gap-2.5 mt-2">
                <a href="#contact" onClick={() => setSel(null)} className="px-[18px] py-3 rounded-[10px] bg-foreground text-[hsl(222,87%,4%)] font-semibold text-sm">I want something like this</a>
                <button onClick={() => setSel(null)} className="px-[18px] py-3 rounded-[10px] border border-[hsl(225,35%,18%)] text-sm">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
