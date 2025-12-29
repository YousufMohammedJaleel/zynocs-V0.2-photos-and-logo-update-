import React, { useState, useEffect } from 'react';
import { ArrowRight, Terminal, Cloud, Lock, Zap, Database, Globe, Atom, Code, Server, Box, Layers, Smartphone, Wifi } from 'lucide-react';
import { Section } from '../types';

interface HeroProps {
  onNavigate: (section: Section) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [textIndex, setTextIndex] = useState(0);
  const rotatingTexts = ["Intelligence", "Precision", "Speed", "Security"];

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % rotatingTexts.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const row1 = [
    { name: 'React', icon: Atom },
    { name: 'Next.js', icon: Globe },
    { name: 'TypeScript', icon: Code },
    { name: 'Node.js', icon: Server },
    { name: 'Tailwind CSS', icon: Layers },
    { name: 'React Native', icon: Smartphone },
    { name: 'GraphQL', icon: Zap },
    { name: 'Vue.js', icon: Box },
  ];

  const row2 = [
    { name: 'AWS Cloud', icon: Cloud },
    { name: 'Docker', icon: Box },
    { name: 'PostgreSQL', icon: Database },
    { name: 'Kubernetes', icon: Server },
    { name: 'Cybersecurity', icon: Lock },
    { name: 'Gemini AI', icon: Terminal }, // Changed Cpu to Terminal as Cpu wasn't imported in some versions or conflicts
    { name: 'Python', icon: Terminal },
    { name: 'DevOps', icon: Wifi },
  ];

  const TechChip = ({ name, Icon }: { name: string; Icon: React.ElementType }) => (
    <div className="flex items-center space-x-3 px-6 py-3 rounded-full bg-slate-800/40 border border-slate-700/50 backdrop-blur-md shadow-lg min-w-max hover:bg-slate-800/80 hover:border-brand-500/30 hover:shadow-brand-500/20 transition-all duration-300 group/chip cursor-default">
      <Icon className="w-5 h-5 text-brand-400 group-hover/chip:text-brand-300 transition-colors" />
      <span className="text-slate-300 font-medium group-hover/chip:text-white transition-colors">{name}</span>
    </div>
  );

  return (
    <div className="relative min-h-screen flex flex-col pt-20 overflow-hidden">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 bg-grid-pattern -z-20 opacity-40"></div>
      
      {/* Animated Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-brand-500/10 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full mix-blend-screen filter blur-3xl animate-blob" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="flex-grow flex items-center justify-center relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-left animate-fade-in-up">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 backdrop-blur-sm mb-8">
                <span className="flex h-2 w-2 rounded-full bg-brand-400 mr-2 animate-pulse"></span>
                <span className="text-brand-300 text-sm font-medium tracking-wide">FUTURE TECH SOLUTIONS</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
                Innovate with <br />
                <span key={textIndex} className="gradient-text animate-fade-in-up inline-block min-w-[300px]">
                  {rotatingTexts[textIndex]}
                </span>
              </h1>
              
              <p className="mt-4 max-w-lg text-xl text-slate-400 mb-10 leading-relaxed">
                Zynocs architects enterprise-grade digital ecosystems. We merge cutting-edge AI with robust engineering to future-proof your business.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={() => onNavigate(Section.Contact)}
                  className="px-8 py-4 rounded-lg bg-gradient-to-r from-brand-600 to-accent-600 text-white font-bold text-lg shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 transition-all hover:-translate-y-1 flex items-center justify-center group"
                >
                  Start Project
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button 
                  onClick={() => onNavigate(Section.Services)}
                  className="px-8 py-4 rounded-lg border border-slate-700 bg-slate-900/50 text-white font-semibold text-lg hover:bg-slate-800 transition-all hover:-translate-y-1 backdrop-blur-sm"
                >
                  Explore Services
                </button>
              </div>
            </div>

            {/* Right Visual - Floating Code Card */}
            <div className="hidden lg:block relative animate-float">
               <div className="relative z-10 glass-card p-6 rounded-2xl border-slate-700/50 transform rotate-2 hover:rotate-0 transition-all duration-500 group">
                  <div className="flex items-center justify-between mb-4 border-b border-slate-700 pb-4">
                     <div className="flex space-x-2">
                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                     </div>
                     <span className="text-xs text-slate-500 font-mono">zynocs_core.ts</span>
                  </div>
                  <div className="space-y-3 font-mono text-sm">
                     <div className="text-pink-400">import <span className="text-white">{'{ AI, Cloud }'}</span> from <span className="text-green-400">'@zynocs/core'</span>;</div>
                     <div className="text-slate-400">// Initializing Enterprise Module</div>
                     <div className="pl-4 border-l-2 border-slate-700 group-hover:border-brand-500 transition-colors">
                        <div className="text-blue-400">const <span className="text-yellow-300">solution</span> = <span className="text-purple-400">await</span> Zynocs.build({'{'}</div>
                        <div className="pl-4 text-white">performance: <span className="text-orange-400">'MAX'</span>,</div>
                        <div className="pl-4 text-white">security: <span className="text-orange-400">'LEVEL_5'</span>,</div>
                        <div className="pl-4 text-white">scalability: <span className="text-purple-400">true</span></div>
                        <div className="text-blue-400">{'}'});</div>
                     </div>
                     <div className="text-green-400 mt-4">{'>'} System Ready...</div>
                     <div className="text-brand-400 animate-pulse">{'>'} Deploying Success...</div>
                  </div>
               </div>
               
               {/* Background Glow behind card */}
               <div className="absolute inset-0 bg-gradient-to-tr from-brand-600 to-accent-600 blur-3xl opacity-20 -z-10 rounded-full transform scale-110"></div>
            </div>

          </div>
        </div>
      </div>

      {/* Modern Dual Marquee */}
      <div className="relative border-y border-slate-800 bg-slate-950/50 backdrop-blur-md py-10 mt-12 mb-0 overflow-hidden">
        
        {/* Gradient Masks for smooth fade out */}
        <div className="absolute inset-y-0 left-0 w-24 md:w-48 bg-gradient-to-r from-[#020617] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute inset-y-0 right-0 w-24 md:w-48 bg-gradient-to-l from-[#020617] to-transparent z-10 pointer-events-none"></div>

        {/* Row 1: Moving Left */}
        <div className="flex mb-6 group hover:cursor-grab active:cursor-grabbing">
            <div className="flex animate-marquee space-x-8 px-4 min-w-full shrink-0">
              {[...row1, ...row1].map((tech, idx) => (
                <TechChip key={`r1-${idx}`} name={tech.name} Icon={tech.icon} />
              ))}
            </div>
            <div className="flex animate-marquee space-x-8 px-4 min-w-full shrink-0">
              {[...row1, ...row1].map((tech, idx) => (
                <TechChip key={`r1-dup-${idx}`} name={tech.name} Icon={tech.icon} />
              ))}
            </div>
        </div>

        {/* Row 2: Moving Right */}
        <div className="flex group hover:cursor-grab active:cursor-grabbing">
            <div className="flex animate-marquee-reverse space-x-8 px-4 min-w-full shrink-0">
              {[...row2, ...row2].map((tech, idx) => (
                <TechChip key={`r2-${idx}`} name={tech.name} Icon={tech.icon} />
              ))}
            </div>
            <div className="flex animate-marquee-reverse space-x-8 px-4 min-w-full shrink-0">
              {[...row2, ...row2].map((tech, idx) => (
                <TechChip key={`r2-dup-${idx}`} name={tech.name} Icon={tech.icon} />
              ))}
            </div>
        </div>

      </div>
    </div>
  );
};