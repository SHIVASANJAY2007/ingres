import React from 'react';
import { Section, SectionHeader } from '../ui/Section';
import { Database, Calculator, Map as MapIcon, PieChart, FileText } from 'lucide-react';

const steps = [
  {
    icon: Database,
    title: "Data Collection",
    desc: "Ingestion of rainfall, water level, and extraction data from state agencies."
  },
  {
    icon: Calculator,
    title: "Scientific Estimation",
    desc: "Application of GEC (Groundwater Estimation Committee) methodology."
  },
  {
    icon: MapIcon,
    title: "GIS Analysis",
    desc: "Spatial mapping of recharge zones and aquifer boundaries."
  },
  {
    icon: PieChart,
    title: "Classification",
    desc: "Categorizing units as Safe, Critical, or Over-Exploited."
  },
  {
    icon: FileText,
    title: "Decision Support",
    desc: "Generating actionable reports for policy and planning."
  }
];

export const HowItWorks = () => {
  return (
    <Section id="methodology" background="gray">
      <SectionHeader 
        title="How INGRES Works" 
        subtitle="A systematic, data-driven approach to groundwater estimation."
      />
      
      <div className="relative mt-16">
        {/* Connector Line (Desktop) */}
        <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-slate-300 -z-10" />
        
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center group">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-100 flex items-center justify-center shadow-sm mb-6 group-hover:border-blue-100 group-hover:scale-110 transition-all duration-300 z-10">
                <step.icon className="text-blue-600" size={32} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed px-2">
                {step.desc}
              </p>
              
              {/* Mobile Connector */}
              {index !== steps.length - 1 && (
                <div className="md:hidden absolute bottom-[-32px] left-1/2 w-0.5 h-8 bg-slate-300" />
              )}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
