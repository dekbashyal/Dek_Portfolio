import { motion } from 'motion/react';
import { ArrowRight, Github, Link as LinkIcon } from 'lucide-react';


const projects = [
  {
    id: '01',
    title: 'Land Surveying Services',
    desc: 'Professional web platform for land surveying and geospatial services in Nepal.',
    tags: ['GIS', 'SERVICES'],
    image: 'land_project.png',
    liveUrl: 'https://landsurveyingservices.vercel.app/'
  },
  {
    id: '02',
    title: 'Bookstore',
    desc: 'Full-featured bookstore frontend with browse, search, and responsive UI.',
    tags: ['E-COMMERCE', 'FULLSTACK'],
    image: 'Book_project.png',
    liveUrl: 'https://bookstore-frontend-two-roan.vercel.app/'
  },
  {
    id: '03',
    title: 'Everest Global Network',
    desc: 'Corporate website for a Nepali global networking and communications company.',
    tags: ['CORPORATE', 'NEPAL'],
    image: 'everest_project.png',
    liveUrl: 'https://www.everestglobalnetwork.com.np/'
  }
];

export function Projects() {
  return (
    <section className="py-24 px-8 bg-surface-container-lowest" id="projects">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <span className="font-sans uppercase tracking-widest text-[10px] text-primary mb-4 block font-bold">Curated Work</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold tracking-tight leading-tight text-white">Functional art for the modern web.</h2>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {projects.map(p => (
            <motion.article 
              key={p.id}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-xl bg-surface-container-low transition-all duration-500"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 group-hover:opacity-80"
                  referrerPolicy="no-referrer"
                />
              </div>
              <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="absolute inset-0 z-10"></a>
              <div className="p-8">
                <div className="flex gap-2 mb-4">
                  {p.tags.map(tag => (
                    <span key={tag} className="text-[8px] font-sans tracking-widest uppercase text-primary border border-primary/20 px-2 py-1 rounded font-bold">{tag}</span>
                  ))}
                </div>
                <h3 className="font-headline text-2xl font-bold mb-4 text-white">{p.title}</h3>
                <p className="text-on-surface-variant font-light text-sm mb-6 leading-relaxed">{p.desc}</p>
                <div className="flex items-center gap-4">
                  <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors duration-300">
                    <LinkIcon size={16} />
                    <span className="text-[10px] font-sans uppercase tracking-widest font-bold">Live Demo</span>
                  </a>
                  <a href="https://github.com/dekbashyal" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-on-surface hover:text-primary transition-colors duration-300">
                    <Github size={16} />
                    <span className="text-[10px] font-sans uppercase tracking-widest font-bold">Github</span>
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
