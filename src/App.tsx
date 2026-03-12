import React from 'react';
import { motion } from 'motion/react';
import { 
  Twitter, 
  Send, 
  MessageSquare, 
  Phone, 
  ExternalLink, 
  ArrowRight, 
  Palette, 
  Layers, 
  Zap,
  Github,
  Instagram,
  Mail
} from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "MID-CAP PnL Contest",
    description: "Visual design for a 50+ SOL prize pool trading competition on Solana, featuring neon aesthetics and data-driven graphics.",
    link: "https://x.com/HenryBaleWeaver/status/2026555014198563145?s=20",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Shinkai Web Guide",
    description: "Comprehensive user onboarding and educational graphics for the Shinkai Web platform, focusing on clarity and flow.",
    link: "https://x.com/HenryBaleWeaver/status/2027055433324879917?s=20",
    image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Cortex Yield Optimization",
    description: "Branding and visual storytelling for a multi-agent yield optimization protocol on Solana, utilizing brutalist design elements.",
    link: "https://x.com/HenryBaleWeaver/status/2029091782307529194?s=20",
    image: "https://images.unsplash.com/photo-1675271591211-126ad94e495d?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "SYRA AI Infrastructure",
    description: "Institutional-grade intelligence and automated execution layer for smart money on Solana, emphasizing security and precision.",
    link: "https://x.com/HenryBaleWeaver/status/2027771112881557809?s=20",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop"
  }
];

const Navbar = () => (
  <nav className="fixed top-0 left-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
    <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
      <div className="text-xl font-display font-bold tracking-tighter">
        HENRY<span className="text-amber-500">.</span>
      </div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-zinc-400">
        <a href="#home" className="hover:text-white transition-colors">Home</a>
        <a href="#about" className="hover:text-white transition-colors">About</a>
        <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
        <a href="#contact" className="hover:text-white transition-colors">Contact</a>
      </div>
      <a 
        href="#contact" 
        className="px-5 py-2 bg-white text-black text-sm font-bold rounded-full hover:bg-amber-500 hover:text-white transition-all duration-300"
      >
        Hire Me
      </a>
    </div>
  </nav>
);

const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
    {/* Background Elements */}
    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-amber-500/10 rounded-full blur-[120px]" />
    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-[120px]" />
    
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-3xl"
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-amber-500 mb-6">
          <Zap size={14} />
          <span>Available for new projects</span>
        </div>
        
        <h2 className="text-xl md:text-2xl font-medium text-zinc-400 mb-4">
          Hello, I'm <span className="text-white">Henry Bale Weaver</span>.
        </h2>
        
        <h1 className="text-5xl md:text-8xl font-bold leading-[0.9] mb-8">
          Creative Graphic Designer | Bringing <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-emerald-500">Ideas to Life</span>.
        </h1>
        
        <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl leading-relaxed">
          With over 4 years of professional experience, I specialize in crafting visually stunning designs that communicate, inspire, and captivate. Let's build something amazing together.
        </p>
        
        <div className="flex flex-wrap gap-4">
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#portfolio"
            className="px-8 py-4 bg-amber-500 text-black font-bold rounded-xl flex items-center gap-2 hover:bg-amber-400 transition-colors"
          >
            View My Work <ArrowRight size={18} />
          </motion.a>
          <motion.a 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl hover:bg-white/10 transition-colors"
          >
            Hire Me
          </motion.a>
        </div>
      </motion.div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-32 bg-zinc-900/50">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative">
            <img 
              src="https://picsum.photos/seed/henry/600/800" 
              alt="Henry Bale Weaver" 
              className="rounded-3xl grayscale hover:grayscale-0 transition-all duration-700 object-cover w-full aspect-[3/4]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-amber-500 rounded-2xl flex flex-col items-center justify-center text-black">
              <span className="text-4xl font-bold">4+</span>
              <span className="text-xs font-bold uppercase tracking-wider">Years Exp.</span>
            </div>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-bold text-amber-500 uppercase tracking-[0.2em] mb-4">Who I Am</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            A passionate designer dedicated to visual storytelling.
          </h3>
          <p className="text-lg text-zinc-400 mb-8 leading-relaxed">
            I am a passionate graphic designer with a strong track record of delivering high-quality visual content. Over the last 4 years, I have worked on numerous projects, honing my skills in various aspects of design.
          </p>
          <p className="text-lg text-zinc-400 mb-10 leading-relaxed">
            Whether it's branding, digital illustrations, or social media graphics, I focus on the details that make a design truly stand out. My goal is to transform your vision into a compelling visual story.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Palette className="text-amber-500 mb-4" size={24} />
              <h4 className="font-bold mb-2">Branding</h4>
              <p className="text-sm text-zinc-500">Creating unique identities that resonate.</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <Layers className="text-emerald-500 mb-4" size={24} />
              <h4 className="font-bold mb-2">Illustration</h4>
              <p className="text-sm text-zinc-500">Visualizing ideas through digital art.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Portfolio = () => (
  <section id="portfolio" className="py-32">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <h2 className="text-sm font-bold text-amber-500 uppercase tracking-[0.2em] mb-4">Featured Projects</h2>
          <h3 className="text-4xl md:text-5xl font-bold">My Creative Journey</h3>
        </div>
        <p className="text-zinc-400 max-w-md">
          Take a look at some of my recent work. Each project is a blend of strategy, creativity, and technical precision.
        </p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-3xl bg-zinc-900 border border-white/5"
          >
            <div className="aspect-[16/10] overflow-hidden">
              <img 
                src={project.image} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-8">
              <div className="flex justify-between items-start mb-4">
                <h4 className="text-2xl font-bold">{project.title}</h4>
                <a 
                  href={project.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-white/5 hover:bg-amber-500 hover:text-black transition-all duration-300"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
              <p className="text-zinc-400 mb-6">{project.description}</p>
              <div className="flex gap-2">
                <span className="px-3 py-1 rounded-full bg-white/5 text-xs font-medium text-zinc-500">Design</span>
                <span className="px-3 py-1 rounded-full bg-white/5 text-xs font-medium text-zinc-500">Creative</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Contact = () => (
  <section id="contact" className="py-32 bg-zinc-900/50 relative overflow-hidden">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />
    
    <div className="max-w-7xl mx-auto px-6 relative z-10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-sm font-bold text-amber-500 uppercase tracking-[0.2em] mb-4">Let's Work Together</h2>
        <h3 className="text-5xl md:text-7xl font-bold mb-8">Ready to start your next project?</h3>
        <p className="text-xl text-zinc-400 mb-16">
          Feel free to reach out to me through any of the platforms below. I'm always open to discussing new ideas and creative collaborations.
        </p>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <ContactCard 
            icon={<Twitter size={24} />} 
            label="X (Twitter)" 
            value="@HenryBaleWeaver" 
            link="https://x.com/HenryBaleWeaver"
            color="hover:text-sky-400"
          />
          <ContactCard 
            icon={<Send size={24} />} 
            label="Telegram" 
            value="t.me/HenryBaleWeaver" 
            link="https://t.me/HenryBaleWeaver"
            color="hover:text-blue-400"
          />
          <ContactCard 
            icon={<MessageSquare size={24} />} 
            label="Discord" 
            value="HenryBaleWeaver" 
            link="https://discordapp.com/users/1349762567366639687"
            color="hover:text-indigo-400"
          />
          <ContactCard 
            icon={<Phone size={24} />} 
            label="WhatsApp" 
            value="01780791809" 
            link="https://wa.me/8801780791809"
            color="hover:text-emerald-400"
          />
        </div>
      </div>
    </div>
  </section>
);

const ContactCard = ({ icon, label, value, link, color }: { icon: React.ReactNode, label: string, value: string, link: string, color: string }) => (
  <motion.a 
    whileHover={{ y: -5 }}
    href={link}
    target="_blank"
    rel="noopener noreferrer"
    className={`p-8 rounded-3xl bg-zinc-950 border border-white/5 flex flex-col items-center text-center transition-all duration-300 group ${color}`}
  >
    <div className="mb-4 p-4 rounded-2xl bg-white/5 group-hover:bg-white/10 transition-colors">
      {icon}
    </div>
    <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2">{label}</span>
    <span className="font-bold text-zinc-200">{value}</span>
  </motion.a>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="text-xl font-display font-bold tracking-tighter">
        HENRY<span className="text-amber-500">.</span>
      </div>
      <div className="text-zinc-500 text-sm">
        © {new Date().getFullYear()} Henry Bale Weaver. All rights reserved.
      </div>
      <div className="flex gap-6">
        <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Twitter size={18} /></a>
        <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Instagram size={18} /></a>
        <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Github size={18} /></a>
        <a href="#" className="text-zinc-500 hover:text-white transition-colors"><Mail size={18} /></a>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-amber-500 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
