import { useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { EnvelopeSimple, Briefcase, ArrowUpRight, PaperPlaneTilt, Check } from 'phosphor-react';

const mono = "font-['JetBrains_Mono',monospace]";
const input = 'px-3.5 py-[13px] rounded-[10px] bg-[hsl(225,45%,7.5%)] border border-[hsl(225,35%,16%)] text-foreground text-[15px] font-normal outline-none focus:border-[hsl(217,91%,60%)] placeholder:text-[hsl(215,16%,47%)]';
const label = 'flex flex-col gap-2 text-[13px] font-medium text-[hsl(215,20.2%,75%)]';
const NEEDS = ['Automation', 'CRM / ads integration', 'Website or app', 'Not sure yet'];

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [needs, setNeeds] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });
  const toggle = (n: string) => setNeeds(needs.includes(n) ? needs.filter((x) => x !== n) : [...needs, n]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !/\S+@\S+\.\S+/.test(form.email) || !form.message.trim()) {
      setError('Please add your name, a valid email and a short message.');
      return;
    }
    setError('');
    setStatus('sending');
    const message = needs.length ? `[Needs: ${needs.join(', ')}]\n\n${form.message}` : form.message;
    const { error: err } = await supabase.functions.invoke('send-contact-email', { body: { ...form, message } });
    if (err) { console.error(err); setStatus('error'); return; }
    setStatus('sent');
  };

  const reset = () => { setForm({ name: '', email: '', message: '' }); setNeeds([]); setStatus('idle'); };

  return (
    <section id="contact" className="pb-20 md:pb-32">
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="rounded-[28px] border border-[hsl(225,35%,15%)] bg-gradient-to-b from-[hsl(225,50%,7.5%)] to-[hsl(225,60%,4%)] p-7 md:p-16 grid lg:grid-cols-2 gap-9 lg:gap-16">
          <div className="flex flex-col">
            <div className={`${mono} text-xs tracking-[0.1em] uppercase text-[hsl(217,91%,68%)] mb-3.5`}>Contact</div>
            <h2 className="text-[32px] md:text-5xl font-semibold tracking-[-0.03em] leading-[1.1] mb-5 [text-wrap:balance]">Let's find the hours your team is losing.</h2>
            <p className="text-[17px] leading-relaxed text-[hsl(215,20.2%,70%)] mb-9 max-w-[440px]">Tell me what's slowing you down. I'll reply with a few concrete ideas — and an honest take on whether automation is worth it.</p>
            <div className="flex flex-col gap-3 mt-auto">
              <a href="mailto:mikaelgwapzi25@gmail.com" className="flex items-center gap-3.5 px-4 py-3.5 rounded-[14px] border border-[hsl(225,35%,15%)] bg-[hsl(225,45%,6%)] text-foreground hover:border-[hsl(217,60%,35%)] transition-colors">
                <EnvelopeSimple size={20} className="text-[hsl(217,91%,68%)]" />
                <div className="flex-1 min-w-0"><div className="text-xs text-[hsl(215,16%,55%)]">Email</div><div className="text-[15px] font-medium break-all">mikaelgwapzi25@gmail.com</div></div>
              </a>
              <a href="https://www.onlinejobs.ph/jobseekers/info/4412218" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3.5 px-4 py-3.5 rounded-[14px] border border-[hsl(225,35%,15%)] bg-[hsl(225,45%,6%)] text-foreground hover:border-[hsl(217,60%,35%)] transition-colors">
                <Briefcase size={20} className="text-[hsl(217,91%,68%)]" />
                <div className="flex-1"><div className="text-xs text-[hsl(215,16%,55%)]">Hire me on</div><div className="text-[15px] font-medium">OnlineJobs.ph profile</div></div>
                <ArrowUpRight size={16} className="text-[hsl(215,16%,55%)]" />
              </a>
              <div className="flex items-center gap-2.5 text-sm text-[hsl(215,20.2%,66%)] px-1 py-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400" />Available for new projects · Philippines, working with US teams
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 rounded-[20px] bg-[hsl(225,45%,5%)] border border-[hsl(225,35%,14%)]">
            {status === 'sent' ? (
              <div className="min-h-[420px] flex flex-col items-center justify-center text-center gap-3.5">
                <span className="w-14 h-14 rounded-full grid place-items-center bg-[hsla(142,70%,45%,0.14)] text-green-400"><Check size={26} weight="bold" /></span>
                <div className="text-[22px] font-semibold">Message sent</div>
                <p className="text-[15px] text-[hsl(215,20.2%,66%)] max-w-[300px] leading-relaxed">Thanks, {form.name.trim().split(' ')[0]}. I'll get back to you soon.</p>
                <button onClick={reset} className="text-sm text-[hsl(217,91%,68%)] mt-2">Send another</button>
              </div>
            ) : (
              <form onSubmit={submit} className="flex flex-col gap-[18px]">
                <div className="grid sm:grid-cols-2 gap-3.5">
                  <label className={label}>Name<input value={form.name} onChange={set('name')} placeholder="Jane Smith" className={input} /></label>
                  <label className={label}>Email<input type="email" value={form.email} onChange={set('email')} placeholder="jane@company.com" className={input} /></label>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] font-medium text-[hsl(215,20.2%,75%)]">What do you need?</span>
                  <div className="flex flex-wrap gap-2">
                    {NEEDS.map((n) => {
                      const on = needs.includes(n);
                      return (
                        <button type="button" key={n} onClick={() => toggle(n)}
                          className={`px-3.5 py-[9px] rounded-full text-[13px] font-medium border transition-colors ${on ? 'border-[hsl(217,91%,60%)] bg-[hsla(217,91%,60%,0.16)] text-[hsl(217,91%,78%)]' : 'border-[hsl(225,35%,18%)] text-[hsl(215,20.2%,72%)] hover:text-foreground'}`}>
                          {n}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <label className={label}>Message<textarea rows={5} value={form.message} onChange={set('message')} placeholder="What's eating up your team's time right now?" className={`${input} resize-y leading-normal`} /></label>
                {error && <div className="text-[13px] text-red-400">{error}</div>}
                {status === 'error' && <div className="text-[13px] text-red-400">Failed to send. Please try again or email me directly.</div>}
                <button type="submit" disabled={status === 'sending'}
                  className="px-5 py-[15px] rounded-xl bg-gradient-to-br from-[hsl(217,91%,58%)] to-[hsl(250,85%,62%)] font-semibold text-[15px] flex items-center justify-center gap-2.5 disabled:opacity-50 hover:opacity-90 transition-opacity">
                  {status === 'sending' ? 'Sending…' : 'Send message'} <PaperPlaneTilt size={16} weight="bold" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
