import { motion } from 'motion/react';
import { Monitor, Lightbulb, MessageCircle } from 'lucide-react';

const aboutData = {
  label: "Narrative",
  title: "About Me",
  intro: "I'm a Full Stack Developer based in Kathmandu, Nepal. I build modern web applications with clean architecture, smooth user experiences, and scalable backends — turning ideas into polished digital products.",
  services: [
    { icon: <Monitor size={20} />, label: "Web Application Development" },
    { icon: <Lightbulb size={20} />, label: "Problem Solving" },
    { icon: <MessageCircle size={20} />, label: "Communication & Collaboration" }
  ]
};

export function About() {
  return (
    <section className="py-24 px-8 bg-surface-container-low" id="about">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Column - Profile Image */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden shadow-[0_0_80px_rgba(173,198,255,0.12)] ring-2 ring-primary/20">
              <img 
                src="/profile.png" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 rounded-full ring-4 ring-primary/30 pointer-events-none"></div>
            </div>
          </motion.div>

          {/* Right Column - Content */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="font-sans uppercase tracking-widest text-[10px] text-primary mb-4 block font-bold">
              {aboutData.label}
            </span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-8 tracking-tight">
              {aboutData.title}
            </h2>
            <p className="text-on-surface-variant font-light text-lg leading-relaxed mb-8">
              {aboutData.intro}
            </p>

            <div className="space-y-4">
              {aboutData.services.map((service, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * index, duration: 0.5 }}
                  className="flex items-center gap-4 w-full rounded-xl border border-primary/20 px-6 py-4 bg-surface-container-highest/20 hover:border-primary/50 hover:bg-surface-container-high transition-all duration-300"
                >
                  <div className="text-primary flex-shrink-0">
                    {service.icon}
                  </div>
                  <span className="font-sans text-sm font-bold tracking-widest uppercase text-primary">
                    {service.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
