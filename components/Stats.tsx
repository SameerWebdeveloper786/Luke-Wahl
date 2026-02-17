
import React from 'react';
import SectionWrapper from './SectionWrapper';

const stats = [
  { value: '20,000+', label: 'Connections', icon: '🤝' },
  { value: '2,500+', label: 'Original Songs', icon: '🎹' },
  { value: '16+ Years', label: 'E-commerce', icon: '📈' },
  { value: '12 Years', label: 'On LinkedIn', icon: '💼' },
];

const Stats: React.FC = () => {
  return (
    <SectionWrapper className="bg-[#111] border-y border-[#F5F5F1]/5">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center text-center space-y-4">
            <span className="text-4xl mb-2">{stat.icon}</span>
            <h3 className="text-5xl font-bold gold-text font-serif">{stat.value}</h3>
            <p className="text-[#F5F5F1]/40 uppercase tracking-[0.2em] text-xs font-semibold">{stat.label}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Stats;
