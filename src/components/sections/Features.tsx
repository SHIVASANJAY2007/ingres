import React from 'react';
import { Section, SectionHeader } from '../ui/Section';
import { Layers, Calendar, CloudRain, ShieldCheck, BarChart3, BookOpen } from 'lucide-react';

const features = [
  {
    icon: Layers,
    title: "GIS-Based Assessment",
    desc: "Visualize groundwater data on interactive maps with administrative boundaries."
  },
  {
    icon: Calendar,
    title: "Historical Data Access",
    desc: "Access decades of groundwater level trends and estimation reports."
  },
  {
    icon: CloudRain,
    title: "Monsoon Analysis",
    desc: "Specific analysis for monsoon and non-monsoon recharge patterns."
  },
  {
    icon: ShieldCheck,
    title: "Transparent Methodology",
    desc: "Open access to the scientific formulas used for resource calculation."
  },
  {
    icon: BarChart3,
    title: "Granular Insights",
    desc: "Drill down from National level to State, District, and Block levels."
  },
  {
    icon: BookOpen,
    title: "Policy Support",
    desc: "Direct inputs for regulation and schemes like Atal Bhujal Yojana."
  }
];

export const Features = () => {
  return (
    <Section id="features">
      <SectionHeader 
        title="Key Features" 
        subtitle="Empowering stakeholders with robust tools for water management."
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group">
            <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
              <feature.icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
            <p className="text-slate-600 leading-relaxed">
              {feature.desc}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
};
