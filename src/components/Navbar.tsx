import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Menu, X, Sparkles } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const navLinks = [
  { name: 'Home', href: '/' },
  // { name: 'About', href: '/about' },
  // { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/projects' },
  // { name: 'Experience', href: '/experience' },
  { name: 'Contact', href: '/contact' },
  { name: 'Explore Me', href: '/explore' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-background/40 backdrop-blur-xl shadow-[0_40px_60px_rgba(0,0,0,0.08)]">
      <div className="max-w-6xl mx-auto px-8 py-6 flex justify-between items-center w-full">
        <Link to="/" className="text-xl font-bold tracking-tighter text-on-surface font-headline">
          Dikshyant Bashyal
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => {
            if (link.name === 'Explore Me') {
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className="bg-secondary-container text-on-primary flex items-center gap-2 text-[10px] font-sans uppercase tracking-widest font-bold px-5 py-2 rounded-full hover:bg-on-primary-container transition-colors duration-300"
                >
                  <Sparkles size={12} />
                  Explore Me
                </Link>
              );
            }
            const isActive = location.pathname === link.href || (link.href.startsWith('/#') && location.hash === link.href.substring(1));
            return (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "font-sans uppercase tracking-widest text-[10px] font-bold transition-colors duration-300",
                  isActive 
                    ? "text-primary border-b-2 border-primary pb-1" 
                    : "text-neutral-400 hover:text-on-surface"
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-on-surface p-2 hover:bg-surface-container-high transition-all duration-300 rounded-lg"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-surface-container-low border-b border-outline-variant px-8 py-6 space-y-4"
        >
          {navLinks.map((link) => {
            if (link.name === 'Explore Me') {
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block bg-secondary-container text-on-primary text-center text-[10px] font-sans uppercase tracking-widest font-bold px-5 py-3 rounded-full hover:bg-on-primary-container transition-colors duration-300"
                >
                  Explore Me
                </Link>
              );
            }
            return (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="block text-neutral-400 hover:text-on-surface font-sans uppercase tracking-widest text-xs font-bold"
              >
                {link.name}
              </Link>
            );
          })}
        </motion.div>
      )}
    </nav>
  );
}
