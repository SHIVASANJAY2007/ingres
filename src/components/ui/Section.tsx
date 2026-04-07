import React from 'react';
import { cn } from '../../lib/utils';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  className?: string;
  children: React.ReactNode;
  id?: string;
  background?: 'white' | 'gray' | 'blue';
}

export const Section: React.FC<SectionProps> = ({ 
  className, 
  children, 
  id, 
  background = 'white',
  ...props 
}) => {
  const bgColors = {
    white: 'bg-white',
    gray: 'bg-slate-50',
    blue: 'bg-blue-900 text-white',
  };

  return (
    <section 
      id={id} 
      className={cn(
        "py-16 md:py-24 px-4 sm:px-6 lg:px-8", 
        bgColors[background], 
        className
      )} 
      {...props}
    >
      <div className="max-w-7xl mx-auto">
        {children}
      </div>
    </section>
  );
};

export const SectionHeader: React.FC<{ title: string; subtitle?: string; align?: 'left' | 'center' }> = ({ 
  title, 
  subtitle, 
  align = 'center' 
}) => (
  <div className={cn("mb-12", align === 'center' ? 'text-center' : 'text-left')}>
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-slate-900 dark:text-white">
      {title}
    </h2>
    {subtitle && (
      <p className="text-lg text-slate-600 max-w-3xl mx-auto dark:text-slate-300">
        {subtitle}
      </p>
    )}
    <div className={cn("h-1.5 w-24 bg-blue-600 mt-6 rounded-full", align === 'center' ? 'mx-auto' : '')} />
  </div>
);
