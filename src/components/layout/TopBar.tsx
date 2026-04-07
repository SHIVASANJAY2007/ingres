import React from 'react';

export const TopBar = () => {
  return (
    <div className="bg-slate-900 text-white text-xs py-2 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-4">
          <span>Government of India</span>
          <span className="hidden sm:inline">|</span>
          <span className="hidden sm:inline">Ministry of Jal Shakti</span>
        </div>
        <div className="flex items-center gap-4">
          <button className="hover:underline">Skip to Main Content</button>
          <span>|</span>
          <button className="hover:underline">Screen Reader Access</button>
          <span>|</span>
          <div className="flex gap-2">
            <button className="font-bold">A+</button>
            <button>A</button>
            <button className="text-xs">A-</button>
          </div>
          <span className="hidden sm:inline">|</span>
          <select className="bg-slate-800 border-none text-white text-xs cursor-pointer hidden sm:block">
            <option>English</option>
            <option>हिन्दी</option>
          </select>
        </div>
      </div>
    </div>
  );
};
