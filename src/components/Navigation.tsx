const Navigation = () => (
  <nav className="sticky top-0 z-40 bg-[hsla(222,87%,2.4%,0.82)] backdrop-blur-md border-b border-[hsl(225,35%,11%)]">
    <div className="max-w-[1200px] mx-auto px-6 py-3.5 flex items-center justify-between gap-6">
      <a href="#top" className="flex items-center gap-2.5 text-foreground">
        <img
          src="/lovable-uploads/6f742785-c181-483d-bd39-718137f2a465.png"
          alt="Mikael Tolentino"
          className="w-[34px] h-[34px] rounded-full object-cover border border-[hsl(225,35%,20%)]"
        />
        <span className="font-semibold text-[15px]">Mikael Tolentino</span>
      </a>
      <div className="flex items-center gap-7 text-sm">
        <a href="#work" className="hidden md:inline text-[hsl(215,20.2%,72%)] hover:text-foreground transition-colors">Work</a>
        <a href="#services" className="hidden md:inline text-[hsl(215,20.2%,72%)] hover:text-foreground transition-colors">Services</a>
        <a href="#about" className="hidden md:inline text-[hsl(215,20.2%,72%)] hover:text-foreground transition-colors">About</a>
        <a href="#contact" className="px-4 py-2.5 rounded-[10px] bg-foreground text-[hsl(222,87%,4%)] font-semibold hover:opacity-90 transition-opacity">Let's talk</a>
      </div>
    </div>
  </nav>
);

export default Navigation;
