import React from 'react';
import { Section, SectionHeader } from '../ui/Section';

const categories = [
  { name: "Safe", color: "bg-green-500", range: "< 70%", desc: "Extraction is within sustainable limits." },
  { name: "Semi-Critical", color: "bg-yellow-400", range: "70% - 90%", desc: "Cautionary stage; needs monitoring." },
  { name: "Critical", color: "bg-orange-500", range: "90% - 100%", desc: "High extraction; urgent measures needed." },
  { name: "Over-Exploited", color: "bg-red-600", range: "> 100%", desc: "Extraction exceeds recharge; critical depletion." },
];

export const Classification = () => {
  return (
    <Section id="classification" background="gray">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeader 
            title="Groundwater Classification" 
            align="left"
            subtitle="Understanding the Stage of Groundwater Extraction (SOE)."
          />
          <p className="text-slate-600 mb-8 text-lg">
            INGRES classifies assessment units based on the percentage of groundwater extraction against the annual replenishable recharge. This classification drives policy interventions.
          </p>
          
          <div className="space-y-4">
            {categories.map((cat, idx) => (
              <div key={idx} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm flex items-center gap-4">
                <div className={`w-3 h-16 ${cat.color} rounded-full flex-shrink-0`} />
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-1">
                    <h4 className="font-bold text-slate-900">{cat.name}</h4>
                    <span className={`text-xs font-bold px-2 py-1 rounded bg-slate-100 text-slate-700`}>
                      SOE {cat.range}
                    </span>
                  </div>
                  <p className="text-sm text-slate-500">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
          <h3 className="text-xl font-bold text-slate-900 mb-6 text-center">National Status Overview (Sample)</h3>
          
          {/* Mock Donut Chart Representation */}
          <div className="relative w-64 h-64 mx-auto mb-8">
            <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
              {/* Circle Background */}
              <path className="text-slate-100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.8" />
              
              {/* Segments (Approximate visual representation) */}
              <path className="text-green-500" strokeDasharray="60, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.8" />
              <path className="text-yellow-400" strokeDasharray="15, 100" strokeDashoffset="-60" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.8" />
              <path className="text-orange-500" strokeDasharray="10, 100" strokeDashoffset="-75" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.8" />
              <path className="text-red-600" strokeDasharray="15, 100" strokeDashoffset="-85" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3.8" />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-3xl font-bold text-slate-800">6,500+</span>
              <span className="text-xs text-slate-500 uppercase tracking-wide">Assessment Units</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-sm">
             <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-green-500"></span> Safe</div>
             <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-yellow-400"></span> Semi-Critical</div>
             <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-orange-500"></span> Critical</div>
             <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-600"></span> Over-Exploited</div>
          </div>
        </div>
      </div>
    </Section>
  );
};
