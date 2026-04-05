import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, PlayCircle, Terminal, TrendingUp } from 'lucide-react';

export function Explore() {
  const [email, setEmail] = React.useState('');

  const handleJoin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    const subject = encodeURIComponent("Newsletter Subscription");
    const body = encodeURIComponent(`I'd like to stay in the loop with your updates.\n\nSubscriber Email: ${email}`);
    window.location.href = `mailto:dekbashyal@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <main>
      <section className="pt-40 pb-20 px-8 max-w-6xl mx-auto">
        <div className="flex flex-col space-y-4">
          <span className="font-sans uppercase tracking-[0.2em] text-primary text-[10px] font-bold">Candid Chronicles</span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-on-surface max-w-3xl leading-[1.1]">
            Life Beyond <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-container">The Keyboard.</span>
          </h1>
          <p className="text-on-surface-variant max-w-xl text-lg leading-relaxed pt-4 font-light">
            A curated collection of stories, adventures, and creative pursuits. From Himalayan trails to cinematic storytelling, this is my architectural playground for hobbies.
          </p>
        </div>
      </section>

      <section className="pb-32 px-8 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Main Story */}
          <div className="md:col-span-8 group cursor-pointer">
            <div className="relative h-[500px] rounded-xl overflow-hidden bg-surface-container-high transition-all duration-500 hover:scale-[0.99]">
              <img 
                src="/abc.png" 
                alt="Annapurna" 
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-10 space-y-3">
                <div className="flex items-center gap-2">
                  <span className="bg-primary/20 backdrop-blur-md text-primary px-3 py-1 rounded-full text-[8px] font-bold tracking-widest uppercase font-sans">Adventure</span>
                  <span className="text-on-surface-variant text-[10px] font-sans font-bold">OCT 2024</span>
                </div>
                <h2 className="text-3xl font-bold text-on-surface tracking-tight group-hover:text-primary transition-colors">Trekked to Annapurna Base Camp</h2>
                <p className="text-on-surface-variant max-w-md text-sm leading-relaxed font-light">
                  A 5-day journey through the heart of the Himalayas. Discovering resilience in the thin air and finding clarity above 5,000 meters.
                </p>
                {/* <div className="pt-4 flex items-center gap-2 text-primary font-bold text-[10px] font-sans tracking-widest group-hover:gap-4 transition-all">
                  READ THE LOG <ArrowRight size={14} />
                </div> */}
              </div>
            </div>
          </div>

          {/* Secondary Story */}
          <div className="md:col-span-4 group cursor-pointer">
            <div className="relative h-125 rounded-xl overflow-hidden bg-surface-container-high transition-all duration-500 hover:scale-[0.99]">
              <img 
                src="/vlogging.png" 
                alt="Camera" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 space-y-3">
                <span className="bg-tertiary-container/20 backdrop-blur-md text-tertiary px-3 py-1 rounded-full text-[8px] font-bold tracking-widest uppercase font-sans">Vlogging</span>
                <h3 className="text-2xl font-bold text-on-surface tracking-tight">The Art of Visual Silence</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed font-light">
                  Exploring the unseen and untouched moments of travel through the lens. A cinematic journey into the beauty of stillness and the stories that unfold in between.
                </p>
                {/* link to my youtube channel */}
                <a href="https://www.youtube.com/@triend" target="_blank" rel="noopener noreferrer">
                  <div className="pt-4 flex items-center gap-2 text-primary font-bold text-[10px] font-sans tracking-widest group-hover:gap-4 transition-all">
                    Visit Youtube Channel <PlayCircle size={14} />
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Photography */}
          <div className="md:col-span-6 group cursor-pointer">
            <div className="relative h-[400px] rounded-xl overflow-hidden bg-surface-container-high transition-all duration-500 hover:scale-[0.99]">
              <img 
                src="photography.png" 
                alt="Tree" 
                className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 space-y-3">
                <span className="bg-secondary-container/20 backdrop-blur-md text-secondary px-3 py-1 rounded-full text-[8px] font-bold tracking-widest uppercase font-sans">Photography</span>
                <h3 className="text-2xl font-bold text-on-surface tracking-tight">Grain and Grit</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed font-light">
                  A journey through the grain and grit of photography from my travels across Nepal's Mountains.
                </p>
              </div>
            </div>
          </div>

          {/* Lifestyle */}
          <div className="md:col-span-6 group cursor-pointer">
            <div className="relative h-[400px] rounded-xl overflow-hidden bg-surface-container-high transition-all duration-500 hover:scale-[0.99]">
              <img 
                src="/lifestyle.png" 
                alt="Morning Walk" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-8 space-y-3">
                <span className="bg-primary/20 backdrop-blur-md text-primary px-3 py-1 rounded-full text-[8px] font-bold tracking-widest uppercase font-sans">Lifestyle</span>
                <h3 className="text-2xl font-bold text-on-surface tracking-tight">The Morning Ritual</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed font-light">
                  Early mornings start with a walk — sometimes it ends on the basketball court. Movement before the screen is non-negotiable.
                </p>
              </div>
            </div>
          </div>

          {/* Creative Coding */}
          <div className="md:col-span-12 group cursor-pointer">
            <div className="relative h-[350px] rounded-xl overflow-hidden bg-surface-container-high transition-all duration-500 hover:scale-[0.99]">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
              <div className="absolute inset-0 flex items-center justify-end pr-20 opacity-20 pointer-events-none">
                <TrendingUp size={200} />
              </div>
              <div className="absolute inset-0 flex flex-col justify-center p-12 space-y-4">
                <span className="bg-primary-container/20 backdrop-blur-md text-on-primary-container px-3 py-1 rounded-full text-[8px] font-bold tracking-widest uppercase font-sans w-fit">Side Project</span>
                <h2 className="text-4xl font-bold text-on-surface tracking-tight max-w-xl">Beyond the Code: Digital Growth</h2>
                <p className="text-on-surface-variant max-w-lg font-light">
                  Actively learning social media handling, SEO strategy, and digital marketing — because building great products means nothing if no one finds them.
                </p>
                {/* <div className="pt-2 flex items-center gap-2 text-primary font-bold text-[10px] font-sans tracking-widest group-hover:gap-4 transition-all">
                  EXPLORE THE JOURNEY <TrendingUp size={14} />
                </div> */}
              </div>
            </div> 
          </div>
        </div>
      </section>

      <section className="py-24 bg-surface-container-low">
        <div className="max-w-6xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-4 text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-on-surface">Stay in the Loop.</h2>
            <p className="text-on-surface-variant max-w-md font-light">I send occasional updates about new treks, vlog releases, and technical deep-dives.</p>
          </div>
          <div className="w-full max-w-md">
            <form className="flex gap-2" onSubmit={handleJoin}>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email Address" 
                required
                className="flex-grow bg-surface-container-high border-none rounded-lg px-6 py-4 text-on-surface focus:ring-2 focus:ring-primary placeholder:text-neutral-500 transition-all"
              />
              <button type="submit" className="btn-gradient px-8 py-4 rounded-lg">JOIN</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
