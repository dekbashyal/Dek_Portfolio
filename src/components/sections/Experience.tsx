export function Experience() {
  return (
    <section className="py-24 px-8" id="experience">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <span className="font-sans uppercase tracking-widest text-[10px] text-primary mb-4 block font-bold">The Journey</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface tracking-tight">Professional Path</h2>
        </div>
        
        <div className="relative">
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-outline-variant -translate-x-1/2"></div>
          
          <div className="relative grid md:grid-cols-2 gap-8 mb-12">
            <div className="md:order-1 md:text-right pr-8 md:pr-12">
              <div className="inline-block px-4 py-1 rounded-full bg-surface-container-high border border-outline-variant text-primary font-sans text-[8px] uppercase tracking-widest mb-2 font-bold">2025 - Feb 2026</div>
              <h3 className="font-headline text-xl font-bold mb-1 text-on-surface">Full Stack Developer Intern</h3>
              <p className="text-primary font-sans text-[10px] tracking-widest uppercase mb-4 font-bold">Origin Tech</p>
            </div>
            <div className="relative pl-8 md:pl-12 md:order-2">
              <span className="absolute left-0 md:-left-[4px] top-2 w-2 h-2 rounded-full bg-primary ring-4 ring-primary/10"></span>
              <ul className="space-y-3 text-on-surface-variant font-light text-sm leading-relaxed">
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-outline-variant flex-shrink-0"></span>
                  Developed responsive UI components.
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-outline-variant flex-shrink-0"></span>
                  Implemented and integrated backend functionalities.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
