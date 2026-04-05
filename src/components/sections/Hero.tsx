import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { About } from './About';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 px-8 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-tertiary-container/5 blur-[120px] rounded-full"></div>
      </div>
      
      <div className="relative z-10 max-w-6xl w-full text-center">
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans uppercase tracking-[0.3em] text-[10px] text-primary mb-6 block font-bold"
        >
          Architecting Digital Excellence
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="font-headline text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-on-surface mb-8 leading-[0.9]"
        >
          Dikshyant <br className="hidden md:block" /> Bashyal
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-headline text-2xl md:text-3xl text-on-surface-variant font-light mb-4"
        >
          Full Stack Software Developer
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 text-[10px] font-sans tracking-wider text-neutral-500 mb-12 font-bold uppercase"
        >
          <span>Modern Design</span>
          <span className="text-primary opacity-50">•</span>
          <span>Responsive Web App</span>
          <span className="text-primary opacity-50">•</span>
          <span>Better Experience</span>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          {/* <a 
            href="#projects" 
            className="px-10 py-4 rounded-lg btn-gradient text-sm tracking-wide"
          >
            VIEW PROJECTS
          </a> */}
          <a 
            href="#contact" 
            className="px-10 py-4 rounded-lg border border-outline-variant backdrop-blur-md text-on-surface font-bold text-sm tracking-wide hover:bg-surface-container-high transition-all duration-300"
          >
            LET'S TALK
          </a>
        </motion.div>
      </div>
      
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-40"
      >
        <ArrowRight className="rotate-90" />
      </motion.div>
    </section>
    

  );
}
