import React from 'react';
import { motion } from 'framer-motion';
import { Database, Server, Cpu, Globe, DatabaseZap, Network, ArrowRight } from 'lucide-react';

const FlowCard = ({ title, icon: Icon, delay, description }: { title: string, icon: any, delay: number, description: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay, duration: 0.6 }}
    className="relative group w-full"
  >
    <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl opacity-20 group-hover:opacity-50 blur transition duration-500" />
    <div className="relative h-full bg-slate-900 border border-white/10 p-6 rounded-2xl flex flex-col items-center text-center hover:bg-slate-800 transition-colors">
      <div className="w-12 h-12 bg-blue-500/10 rounded-xl flex items-center justify-center mb-4 text-blue-400 group-hover:scale-110 transition-transform">
        <Icon size={24} />
      </div>
      <h3 className="text-white font-medium mb-2">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </div>
  </motion.div>
);

export const SystemFlow = () => {
  return (
    <div className="relative py-32 bg-[#000814] overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-blue-600/5 blur-[120px] pointer-events-none rounded-full" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-white mb-6"
          >
            System <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Architecture</span>
          </motion.h2>
          <p className="text-slate-400 max-w-2xl mx-auto">
            A comprehensive overview of how data flows from source to actionable intelligence via our AI and GIS engines.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10">
          
          {/* Phase 1 */}
          <div className="flex-1 w-full space-y-6">
            <h3 className="text-blue-400 font-medium tracking-wider text-sm uppercase text-center mb-6">1. Data Sources</h3>
            <FlowCard 
              delay={0.1}
              icon={Database} 
              title="Telemetry & Agencies" 
              description="Ingestion of real-time digital water level recorders and state agency data." 
            />
            <FlowCard 
              delay={0.2}
              icon={Globe} 
              title="Spatial Constraints" 
              description="Topographical, rainfall, and resource extraction monitoring data." 
            />
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="hidden lg:flex text-slate-600"
          >
            <ArrowRight size={32} />
          </motion.div>

          {/* Phase 2 */}
          <div className="flex-1 w-full space-y-6">
            <h3 className="text-blue-400 font-medium tracking-wider text-sm uppercase text-center mb-6">2. Processing Core</h3>
            <FlowCard 
              delay={0.3}
              icon={Server} 
              title="GEC Estimation" 
              description="Scientific evaluation of water budgeting based on GEC standards." 
            />
            <FlowCard 
              delay={0.4}
              icon={Network} 
              title="GIS Analysis" 
              description="Mapping boundaries and classifying units into Safe, Critical, or Over-Exploited." 
            />
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="hidden lg:flex text-slate-600"
          >
            <ArrowRight size={32} />
          </motion.div>

          {/* Phase 3 */}
          <div className="flex-1 w-full space-y-6">
            <h3 className="text-blue-400 font-medium tracking-wider text-sm uppercase text-center mb-6">3. Actionable Output</h3>
            <FlowCard 
              delay={0.5}
              icon={DatabaseZap} 
              title="3D Dashboard" 
              description="Real-time rendering of subsurface conditions using interactive models." 
            />
            <FlowCard 
              delay={0.6}
              icon={Cpu} 
              title="Neural Engine (n8n)" 
              description="Conversational AI pulling from 50 years of hydrological data." 
            />
          </div>

        </div>
      </div>
    </div>
  );
};
