import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function Contact() {
  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSendNote = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Collaboration Inquiry from ${formData.name}`);
    const body = encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`);
    window.location.href = `mailto:dekbashyal@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section className="py-24 px-8 bg-surface-container-low relative overflow-hidden" id="contact">
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary/5 blur-[100px] rounded-full"></div>
      </div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-20">
          <div>
            <span className="font-sans uppercase tracking-widest text-[10px] text-primary mb-4 block font-bold">Connectivity</span>
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-on-surface mb-8 tracking-tight">Initiate a Collaboration.</h2>
            <p className="text-on-surface-variant font-light text-lg mb-12 max-w-md leading-relaxed">
              Currently accepting new projects and consulting opportunities. Let’s build something extraordinary together.
            </p>
            
            <div className="space-y-8">
              <a 
                href="mailto:dekbashyal@gmail.com?subject=Collaboration Inquiry"
                className="flex items-center gap-6 group cursor-pointer w-fit"
              >
                <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary transition-transform duration-300 group-hover:scale-110">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="font-sans text-[8px] uppercase tracking-widest text-neutral-500 font-bold">Email Address</p>
                  <p className="text-on-surface font-medium">dekbashyal@gmail.com</p>
                </div>
              </a>
              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary transition-transform duration-300 group-hover:scale-110">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="font-sans text-[8px] uppercase tracking-widest text-neutral-500 font-bold">Phone Number</p>
                  <p className="text-on-surface font-medium">+977-9867470217</p>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-primary transition-transform duration-300 group-hover:scale-110">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="font-sans text-[8px] uppercase tracking-widest text-neutral-500 font-bold">Based In</p>
                  <p className="text-on-surface font-medium">Kathmandu, Nepal (Remote Worldwide)</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-8 md:p-12 rounded-2xl bg-surface-container-highest/30 backdrop-blur-xl border border-outline-variant">
            <form onSubmit={handleSendNote} className="space-y-8">
              <div className="space-y-2">
                <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Your Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe" 
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface transition-colors duration-300 py-3 text-lg font-light"
                />
              </div>
              <div className="space-y-2">
                <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Email Address</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="john@example.com" 
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface transition-colors duration-300 py-3 text-lg font-light"
                />
              </div>
              <div className="space-y-2">
                <label className="font-sans text-[10px] uppercase tracking-widest text-on-surface-variant font-bold">Brief Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="I'd like to discuss a new project..." 
                  rows={4}
                  required
                  className="w-full bg-transparent border-0 border-b-2 border-outline-variant focus:border-primary focus:ring-0 text-on-surface transition-colors duration-300 py-3 text-lg font-light resize-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 rounded-lg btn-gradient text-sm tracking-widest uppercase flex items-center justify-center gap-2 group"
              >
                Send a Note
                <Send size={16} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
