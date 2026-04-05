import { motion } from 'motion/react';

const services = [
  {
    title: 'Frontend Development',
    desc: 'Responsive interfaces with smooth animations and intuitive UX that users love interacting with.',
    skills: ['REACT.JS', 'NEXT.JS', 'TYPESCRIPT', 'TAILWIND CSS', 'FRAMER MOTION', 'THREE.JS']
  },
  {
    title: 'Backend Development',
    desc: 'Building robust, scalable server-side systems with clean APIs, secure authentication, and optimized database architecture.',
    skills: ['NODE.JS', 'POSTGRESQL', 'MONGODB', 'REST API', 'JWT']
  },
  {
    title: 'Full Stack Development',
    desc: 'End-to-end product development from database design to polished UI — owning the entire stack with precision and speed.',
    skills: ['REACT.JS', 'NODE.JS', 'AWS', 'VERCEL', 'GIT']
  },
  {
    title: 'UI/UX & Web Design',
    desc: 'Designing cohesive component libraries and design systems that maintain visual consistency across products at scale.',
    skills: ['FIGMA', 'TAILWIND CSS', 'COMPONENT DESIGN', 'RESPONSIVE', 'ACCESSIBILITY']
  }
];

export function Services() {
  return (
    <section className="py-24 px-8 bg-surface-container-lowest" id="services">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-sans uppercase tracking-widest text-[10px] text-primary mb-4 block font-bold">The Craft</span>
          <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface tracking-tight">Services I Provide</h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -6 }}
              className="p-8 rounded-xl bg-surface-container-low hover:bg-surface-container-high transition-colors duration-500 flex flex-col justify-between gap-8 h-full"
            >
              <div>
                <h3 className="font-headline text-xl font-bold mb-1 text-on-surface">
                  {service.title}
                </h3>
                <p className="text-on-surface-variant font-light text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2 mt-auto">
                {service.skills.map(skill => (
                  <span 
                    key={skill} 
                    className="text-[8px] font-sans tracking-widest uppercase text-primary border border-primary/20 px-3 py-1 rounded-full font-bold bg-primary/5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
