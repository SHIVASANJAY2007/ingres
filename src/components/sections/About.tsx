import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Layers, Droplets, Activity } from 'lucide-react';

export const About = () => {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const yContent = useTransform(scrollYProgress, [0, 1], ["50px", "-50px"]);

  return (
    <div id="about" ref={sectionRef} className="relative min-h-screen py-32 overflow-hidden bg-slate-950">
      {/* Background Elements */}
      <motion.div 
        style={{ y: yBg }}
        className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* Text Content */}
          <motion.div style={{ y: yContent }}>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-5xl md:text-6xl font-bold text-white mb-8 leading-tight">
                Seeing the <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                  Invisible
                </span>
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-12 border-l-2 border-blue-500/30 pl-6">
                Groundwater is India's most critical yet invisible resource. INGRES transforms this hidden data into visible, actionable intelligence using satellite telemetry and advanced GIS modeling.
              </p>
            </motion.div>

            <div className="space-y-8">
              {[
                { 
                  icon: Layers, 
                  title: "Aquifer Mapping", 
                  desc: "3D visualization of subterranean water structures across 6,500+ assessment units." 
                },
                { 
                  icon: Activity, 
                  title: "Real-time Telemetry", 
                  desc: "Live data streams from digital water level recorders nationwide." 
                },
                { 
                  icon: Droplets, 
                  title: "Resource Estimation", 
                  desc: "Automated GEC computation for precise water budgeting." 
                }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2, duration: 0.6 }}
                  className="flex gap-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-500 group-hover:text-white transition-all duration-500 shadow-[0_0_30px_-10px_rgba(59,130,246,0.3)]">
                    <item.icon size={28} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h4 className="text-xl text-white font-medium mb-2">{item.title}</h4>
                    <p className="text-slate-500 leading-relaxed max-w-md">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual Content - Floating Cards */}
          <div className="relative h-[600px] hidden lg:block">
            <motion.div 
              style={{ y: useTransform(scrollYProgress, [0, 1], [100, -100]) }}
              className="absolute top-10 right-10 z-20 w-80"
            >
              <div className="bg-slate-900/80 backdrop-blur-xl border border-white/10 p-6 rounded-3xl shadow-2xl">
                <div className="flex justify-between items-end mb-4">
                  <div>
                    <div className="text-slate-400 text-xs uppercase tracking-wider mb-1">Extraction Level</div>
                    <div className="text-3xl font-bold text-white">62%</div>
                  </div>
                  <div className="text-green-400 text-sm font-bold bg-green-400/10 px-3 py-1 rounded-full">Safe</div>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full w-[62%] bg-gradient-to-r from-blue-500 to-green-400" />
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="absolute inset-0 z-10 rounded-3xl overflow-hidden border border-white/5"
            >
               <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />
               <img 
                 src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop" 
                 alt="Earth Data" 
                 className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
               />
            </motion.div>

             <motion.div 
              style={{ y: useTransform(scrollYProgress, [0, 1], [-50, 50]) }}
              className="absolute bottom-20 -left-10 z-30 w-72"
            >
              <div className="bg-blue-600 p-6 rounded-3xl shadow-[0_20px_50px_-12px_rgba(37,99,235,0.5)]">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white">
                    <Activity size={20} />
                  </div>
                  <div className="text-white font-medium">Live Monitoring</div>
                </div>
                <div className="space-y-2">
                  <div className="h-1 bg-white/20 rounded-full w-full" />
                  <div className="h-1 bg-white/20 rounded-full w-3/4" />
                  <div className="h-1 bg-white/20 rounded-full w-1/2" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
