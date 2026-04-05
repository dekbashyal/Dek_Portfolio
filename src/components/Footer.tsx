export function Footer() {
  return (
    <footer className="bg-surface-container-lowest w-full py-20 border-t border-outline-variant">
      <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <p className="font-sans text-[10px] tracking-widest uppercase text-neutral-400 font-bold">
          © 2026 Dikshyant Bashyal. Built with Atmospheric Precision.
        </p>

        {/* place social links for each platform
        https://github.com/dekbashyal
        https://www.linkedin.com/in/dikshyant-bashyal/
        dekbashyal@gmail.com*/}



        <div className="flex items-center gap-8">
          {[
            { label: 'Github', href: 'https://github.com/dekbashyal' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/dikshyant-bashyal/' },
            { label: 'Email', href: 'mailto:dekbashyal@gmail.com' },
          ].map(link => (
            <a 
              key={link.label} 
              href={link.href} 
              target={link.label !== 'Email' ? "_blank" : undefined}
              rel={link.label !== 'Email' ? "noopener noreferrer" : undefined}
              className="text-neutral-500 hover:text-primary transition-colors duration-200 font-sans text-[10px] uppercase tracking-widest font-bold"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
