import React from 'react';
import { Section, SectionHeader } from '../ui/Section';
import { Building2, GraduationCap, Users, Sprout } from 'lucide-react';

const stakeholders = [
  { icon: Building2, title: "Policymakers", desc: "For evidence-based planning and fund allocation." },
  { icon: Sprout, title: "State Departments", desc: "For monitoring irrigation and drinking water schemes." },
  { icon: GraduationCap, title: "Researchers", desc: "Accessing high-quality data for hydrological studies." },
  { icon: Users, title: "Citizens & NGOs", desc: "Understanding local water security status." },
];

export const Stakeholders = () => {
  return (
    <Section id="stakeholders">
      <SectionHeader title="Who Uses INGRES?" />
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stakeholders.map((item, idx) => (
          <div key={idx} className="text-center p-6 rounded-xl bg-slate-50 hover:bg-white hover:shadow-lg transition-all border border-transparent hover:border-slate-100">
            <div className="w-16 h-16 mx-auto bg-white rounded-full flex items-center justify-center shadow-sm mb-4 text-slate-700">
              <item.icon size={32} />
            </div>
            <h4 className="font-bold text-slate-900 mb-2">{item.title}</h4>
            <p className="text-sm text-slate-500">{item.desc}</p>
          </div>
        ))}
      </div>
    </Section>
  );
};
