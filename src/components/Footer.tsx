import { GithubLogo, LinkedinLogo, Briefcase, EnvelopeSimple } from 'phosphor-react';

const links = [
  { Icon: GithubLogo, href: 'https://github.com', label: 'GitHub' },
  { Icon: LinkedinLogo, href: 'https://linkedin.com', label: 'LinkedIn' },
  { Icon: Briefcase, href: 'https://www.onlinejobs.ph/jobseekers/info/4412218', label: 'OnlineJobs.ph' },
  { Icon: EnvelopeSimple, href: 'mailto:mikaelgwapzi25@gmail.com', label: 'Email' },
];

const Footer = () => (
  <footer className="border-t border-[hsl(225,35%,10%)]">
    <div className="max-w-[1200px] mx-auto px-6 py-7 flex flex-wrap justify-between items-center gap-4 text-[13px] text-[hsl(215,16%,52%)]">
      <span>© {new Date().getFullYear()} Mikael Tolentino</span>
      <div className="flex gap-5">
        {links.map(({ Icon, href, label }) => (
          <a key={label} href={href} aria-label={label} target="_blank" rel="noopener noreferrer" className="text-[hsl(215,16%,55%)] hover:text-foreground transition-colors"><Icon size={18} /></a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
