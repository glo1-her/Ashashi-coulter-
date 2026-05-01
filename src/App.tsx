/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from 'motion/react';
import { 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Linkedin, 
  Instagram, 
  Twitter, 
  Mail, 
  Calendar, 
  TrendingUp, 
  Users, 
  Target,
  Menu,
  X,
  BookOpen,
  ChevronRight
} from 'lucide-react';
import { useState, useEffect } from 'react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-navy-dark/90 backdrop-blur-md py-4 border-b border-white/10 shadow-sm' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-4">
          <div className="font-serif text-2xl font-bold tracking-tighter italic text-gold">SC</div>
          <div className="h-4 w-px bg-white/20"></div>
          <div className="font-serif text-sm tracking-[0.2em] uppercase text-white hidden sm:block">
            SHASHI COULTER
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#about" className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/70 hover:text-gold transition-colors">Strategy</a>
          <a href="#services" className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/70 hover:text-gold transition-colors">The Offerings</a>
          <a href="#testimonials" className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/70 hover:text-gold transition-colors">The Legacy</a>
          <a href="#blog" className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/70 hover:text-gold transition-colors">Insights</a>
          <button className="bg-gold text-navy-dark px-6 py-2 text-[10px] uppercase font-bold tracking-widest hover:bg-gold-light transition-all duration-300">
            Work With Me
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-gold"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-navy-dark border-b border-white/10 p-6 flex flex-col gap-4 shadow-xl"
        >
          <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/70">About</a>
          <a href="#services" onClick={() => setIsMobileMenuOpen(false)} className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/70">Services</a>
          <a href="#testimonials" onClick={() => setIsMobileMenuOpen(false)} className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/70">Results</a>
          <a href="#blog" onClick={() => setIsMobileMenuOpen(false)} className="text-[11px] uppercase tracking-[0.2em] font-medium text-white/70">Insights</a>
          <button className="bg-gold text-navy-dark px-6 py-3 text-[10px] uppercase font-bold tracking-widest">Work With Me</button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block text-gold font-serif italic text-xl mb-4">For the woman who wants it all.</span>
          <h1 className="font-serif text-5xl md:text-8xl text-white leading-[0.9] mb-6">
            Architecting <br />
            <span className="italic text-gold">Iconic</span> Legacies.
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-10 max-w-md">
            High-performance life and business strategy for ambitious women ready to scale their impact without sacrificing their essence.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-gold text-navy-dark px-8 py-3 text-[12px] uppercase font-bold tracking-[0.2em] hover:bg-gold-light transition-all duration-300">
              Inquire Now
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative"
        >
          <div className="relative z-10 rounded-sm overflow-hidden shadow-2xl aspect-[3/4] border border-white/10">
            <img 
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976&auto=format&fit=crop" 
              alt="Shashi Coulter" 
              className="w-full h-full object-cover grayscale opacity-80"
              referrerPolicy="no-referrer"
            />
          </div>
          {/* Decorative Elements */}
          <div className="absolute -top-6 -right-6 w-48 h-48 border border-gold/20 -z-0" />
          <div className="absolute -bottom-10 -left-10 bg-white/5 backdrop-blur-xl p-8 z-20 hidden md:block border border-white/10">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle2 className="text-gold" size={16} />
              <span className="text-white font-serif text-lg italic">Unapologetic Ambition</span>
            </div>
            <p className="text-white/40 text-[10px] uppercase tracking-widest">Strategic growth for the elite.</p>
          </div>
        </motion.div>
      </div>
      
      {/* Background Shapes */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 -z-10" />
    </section>
  );
};

const SocialProof = () => {
  const publications = ["Forbes", "Vogue", "HBR", "Wired", "Elle"];
  
  return (
    <section className="py-12 border-y border-white/5 bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-center md:text-left flex items-center space-x-8">
            <div className="flex flex-col">
              <span className="text-3xl font-serif text-white">500+</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-gold font-bold">Lives Transformed</span>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-30 text-xs tracking-[0.3em] font-serif uppercase italic">
             {publications.map((p) => (
               <span key={p} className="hover:opacity-100 transition-opacity cursor-default">{p}</span>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 overflow-hidden bg-navy-dark text-white border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative">
            <div className="rounded-sm overflow-hidden aspect-square border border-white/10 shadow-2xl">
               <img 
                src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1974&auto=format&fit=crop" 
                alt="Shashi Coulter" 
                className="w-full h-full object-cover grayscale contrast-125"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-gold text-navy-dark p-8 rounded-sm max-w-xs shadow-2xl">
              <h4 className="font-serif italic text-xl mb-2">The Mission</h4>
              <p className="text-[11px] uppercase tracking-widest leading-relaxed font-bold opacity-80">
                Crafting a global standard of female leadership that prioritizes wealth, impact, and radical ease.
              </p>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-4xl md:text-6xl text-white mb-8 border-b border-white/10 pb-8">The Face of <br/><span className="italic text-gold">Sovereign</span> Success.</h2>
              <div className="space-y-6 text-white/60 leading-relaxed text-sm tracking-wide">
                <p>
                  Ten years ago, I was operating in the noise. Today, I teach silence. The silence of absolute authority, the silence of a business that runs itself, and the silence of a legacy built with intention.
                </p>
                <ul className="space-y-4 pt-4">
                  <li className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-[0.2em] text-gold">
                    <CheckCircle2 size={14} />
                    <span>HBS Strategy Alumna</span>
                  </li>
                  <li className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-[0.2em] text-gold">
                    <CheckCircle2 size={14} />
                    <span>Global Performance Architect</span>
                  </li>
                  <li className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-[0.2em] text-gold">
                    <CheckCircle2 size={14} />
                    <span>Founder, The SC Collective</span>
                  </li>
                </ul>
              </div>
              <button className="mt-12 flex items-center gap-2 text-gold text-[10px] uppercase tracking-[0.3em] font-bold group">
                Discover The Method <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const offerings = [
    {
      title: "The Sovereign CEO",
      desc: "One-on-one strategy for scaling your impact while reclaiming your essence.",
      benefits: ["Strategic Architecture", "Decision Advisory", "Confidential Mentorship"],
      icon: <Target className="text-gold" size={24} />
    },
    {
      title: "The SC Collective",
      desc: "Intimate curation of global women leaders focused on radical expansion.",
      benefits: ["Elite Networking", "Structured Growth", "Revenue Optimization"],
      icon: <Users className="text-gold" size={24} />
    },
    {
      title: "High-Performance Lab",
      desc: "Deep mindset recalibration for those ready to lead from absolute authority.",
      benefits: ["Wealth Psychology", "Sovereign Focus", "Zero-Hustle Systems"],
      icon: <TrendingUp className="text-gold" size={24} />
    }
  ];

  return (
    <section id="services" className="py-24 bg-navy-dark text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <span className="text-gold font-serif italic text-xl mb-4 block">The Offerings.</span>
            <h2 className="font-serif text-4xl md:text-6xl text-white">Strategy Built for <span className="italic text-gold">Dominance.</span></h2>
          </div>
          <p className="text-white/40 text-sm italic tracking-widest max-w-xs">Curated exclusively for high-stakes leadership.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {offerings.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 p-12 hover:bg-white/[0.08] transition-all duration-500 group flex flex-col justify-between"
            >
              <div>
                <div className="mb-8 opacity-60 group-hover:opacity-100 transition-opacity">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif italic mb-4 leading-tight">{service.title}</h3>
                <p className="text-white/50 text-[11px] mb-10 leading-relaxed uppercase tracking-wider">{service.desc}</p>
                <ul className="space-y-4 mb-12">
                  {service.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-3 text-[10px] uppercase font-bold tracking-[0.2em] text-white/70">
                      <div className="w-1 h-1 bg-gold rounded-full" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <button className="text-gold text-[10px] uppercase tracking-[0.2em] font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                Learn More <ArrowRight size={12} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const items = [
    {
      name: "Elara Vance",
      role: "CEO, NexaWealth",
      quote: "Working with Shashi wasn't just a business move, it was a soul expansion. We scaled to $4M in eight months, and I've never felt more rested.",
      rating: 5,
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1974&auto=format&fit=crop"
    },
    {
      name: "Jordan Michaels",
      role: "Tech Founder",
      quote: "The strategic clarity is unmatched. Shashi sees around corners I didn't even know existed. She is the secret weapon for the 1%.",
      rating: 5,
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961&auto=format&fit=crop"
    },
    {
      name: "Dr. Maya Singh",
      role: "Global Philanthropist",
      quote: "Shashi helped me bridge the gap between my ambition and my impact. I now lead with authority and massive peace of mind.",
      rating: 5,
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop"
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-navy-dark text-white border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-6xl text-white">The Legacy.</h2>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 p-10 hover:bg-white/[0.08] transition-all duration-500 rounded-sm relative"
            >
              <div className="flex gap-1 mb-6 opacity-60">
                {[...Array(t.rating)].map((_, i) => <Star key={i} size={12} className="fill-gold text-gold" />)}
              </div>
              <p className="text-white/70 italic text-sm leading-relaxed mb-8">"{t.quote}"</p>
              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover grayscale" referrerPolicy="no-referrer" />
                <div>
                  <p className="font-serif italic text-white text-sm">{t.name}</p>
                  <p className="text-[9px] text-gold uppercase tracking-[0.2em] font-bold mt-0.5">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const LeadMagnet = () => {
  return (
    <section className="py-24 bg-navy-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-gold p-12 md:p-20 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
          <div className="relative z-10 max-w-2xl text-navy-dark">
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold mb-6 block opacity-70">Exclusivity Awaits</span>
            <h2 className="font-serif text-4xl md:text-6xl mb-6 leading-tight">The <span className="italic">Expansion</span> Guide.</h2>
            <p className="text-navy-dark/70 text-lg mb-10 leading-relaxed font-medium">
              Download the elite 5-step blueprint to high-performance rituals that transform busy into brilliant.
            </p>
            
            <form className="flex flex-col sm:flex-row gap-0 group">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-white/20 border border-navy-dark/20 px-6 py-4 text-xs font-bold w-full sm:w-72 placeholder-navy-dark/60 outline-none focus:bg-white/30 transition-all"
                required
              />
              <button className="bg-navy-dark text-white px-8 py-4 text-[10px] uppercase font-bold tracking-widest hover:bg-navy-dark/90 transition-all">
                Secure Access
              </button>
            </form>
            <p className="mt-6 text-[9px] uppercase tracking-widest opacity-40 font-bold">
              Strict Confidentiality Maintained.
            </p>
          </div>
          <div className="absolute -right-8 -bottom-12 text-[20rem] font-serif text-white/10 italic pointer-events-none select-none">
            E
          </div>
        </div>
      </div>
    </section>
  );
};

const Blog = () => {
  const posts = [
    {
      title: "The Art of Saying 'No' to Seven-Figures.",
      tag: "Leadership",
      time: "6 min read",
      img: "https://images.unsplash.com/photo-1542626991-cbc4e32524cc?q=80&w=2069&auto=format&fit=crop"
    },
    {
      title: "Why Hustle Culture is a Poverty Trap.",
      tag: "Mindset",
      time: "4 min read",
      img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=2070&auto=format&fit=crop"
    },
    {
      title: "Delegation: The Currency of True Freedom.",
      tag: "Scaling",
      time: "8 min read",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
    }
  ];

  return (
    <section id="blog" className="py-24 bg-navy-dark text-white border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="font-serif text-4xl md:text-6xl text-white mb-4 italic">Insights.</h2>
            <p className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-bold">Curated strategy for the visionary.</p>
          </div>
          <button className="flex items-center gap-2 text-gold text-[10px] uppercase tracking-[0.2em] font-bold hover:text-white transition-colors group">
            View All Insights <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="group cursor-pointer"
            >
              <div className="rounded-sm overflow-hidden mb-8 aspect-[16/10] border border-white/10 grayscale group-hover:grayscale-0 transition-all duration-700">
                 <img 
                  src={post.img} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center gap-3 mb-4 text-[9px] font-bold uppercase tracking-[0.3em] text-gold">
                <span>{post.tag}</span>
                <span className="w-1 h-px bg-white/20" />
                <span className="text-white/30">{post.time}</span>
              </div>
              <h3 className="text-xl font-serif text-white leading-tight group-hover:text-gold transition-colors">{post.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-navy-dark pt-32 pb-12 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-8xl mb-12 italic text-white/90">The <span className="text-gold">Expansion</span> Begins Now.</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-0">
              <button className="bg-gold text-navy-dark px-10 py-5 text-[10px] uppercase font-bold tracking-[0.3em] hover:bg-gold-light transition-all duration-300">
                Book The Strategy Call
              </button>
              <button className="bg-white/5 border border-white/10 text-white px-10 py-5 text-[10px] uppercase font-bold tracking-[0.3em] hover:bg-white hover:text-navy-dark transition-all duration-300">
                Direct Inquiry
              </button>
            </div>
          </motion.div>
        </div>
        
        <div className="grid md:grid-cols-4 gap-12 border-t border-white/10 pt-20 mb-20">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-8">
              <span className="font-serif text-3xl font-bold tracking-tighter italic text-gold">SC</span>
              <div className="h-5 w-px bg-white/20"></div>
              <span className="font-serif text-lg tracking-[0.2em] uppercase text-white/80">SHASHI COULTER</span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed mb-8 text-xs tracking-wide uppercase font-bold">
              Engineering iconic legacies for the woman who chooses to lead with absolute authority.
            </p>
            <div className="flex gap-6 opacity-40">
              <a href="#" className="hover:text-gold hover:opacity-100 transition-all uppercase text-[10px] tracking-[0.2em] font-bold">Linkedin</a>
              <a href="#" className="hover:text-gold hover:opacity-100 transition-all uppercase text-[10px] tracking-[0.2em] font-bold">Instagram</a>
              <a href="#" className="hover:text-gold hover:opacity-100 transition-all uppercase text-[10px] tracking-[0.2em] font-bold">Twitter</a>
            </div>
          </div>
          
          <div>
            <h4 className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-8">The Strategy</h4>
            <ul className="space-y-4 text-white/40 text-[10px] uppercase tracking-widest font-bold">
              <li><a href="#about" className="hover:text-white transition-colors">The Method</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">The Offerings</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">The Legacy</a></li>
              <li><a href="#blog" className="hover:text-white transition-colors">The Insights</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-gold font-bold uppercase tracking-[0.3em] text-[10px] mb-8">Governance</h4>
            <ul className="space-y-4 text-white/40 text-[10px] uppercase tracking-widest font-bold">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Charter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Service Terms</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ethics Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="text-center text-white/10 text-[9px] tracking-[0.4em] uppercase py-8 border-t border-white/5 font-bold">
          &copy; {new Date().getFullYear()} Shashi Coulter Executive Strategy. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="min-h-screen bg-navy-dark selection:bg-gold/30 selection:text-white font-sans">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <About />
        <Services />
        <Testimonials />
        <LeadMagnet />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}
