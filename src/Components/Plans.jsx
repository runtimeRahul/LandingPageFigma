import React, { useState } from 'react';

// Simplified PlanCard component included for a complete solution
const PlanCard = ({ plan, active, onSelect }) => {
  const { title, price, description, features, buttonLabel, highlight } = plan;

  return (
    <div 
      onClick={onSelect}
      className={`relative w-full rounded-xl border p-8 transition-all duration-300 cursor-pointer flex flex-col
        ${active 
          ? 'bg-[#043873] text-white border-[#043873] scale-105 shadow-2xl z-10' 
          : 'bg-white text-[#212529] border-[#FFE492] hover:border-[#4F9CF9]'
        }`}
    >
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <div className="mb-6">
        <span className="text-3xl font-bold">{price}</span>
      </div>
      <p className={`mb-8 font-medium ${active ? 'text-white' : 'text-[#212529]'}`}>
        {description}
      </p>
      
      <ul className="space-y-4 mb-10 flex-grow">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start gap-3">
            <span className={`mt-1 flex-shrink-0 text-xl ${active ? 'text-[#FFE492]' : 'text-[#212529]'}`}>
              ✓
            </span>
            <span className="text-sm leading-relaxed">{feature}</span>
          </li>
        ))}
      </ul>

      <button 
        className={`w-full py-4 rounded-lg font-semibold transition-colors
          ${active 
            ? 'bg-[#4F9CF9] text-white hover:bg-[#2375F4]' 
            : 'bg-white text-[#212529] border border-[#FFE492] hover:bg-[#F5F5F5]'
          }`}
      >
        {buttonLabel}
      </button>
    </div>
  );
};

export default function Plans() {
  const [selectedPlan, setSelectedPlan] = useState(1);

  const plans = [
    {
      title: 'Free',
      price: '$0',
      description: 'Capture ideas and find them quickly',
      features: [
        'Sync unlimited devices',
        '10 GB monthly uploads',
        '200 MB max. note size',
        'Customize Home dashboard and access extra widgets',
        'Connect primary Google Calendar account',
        'Add due dates, reminders, and notifications to your tasks',
      ],
      buttonLabel: 'Get Started',
    },
    {
      title: 'Personal',
      price: '$11.99',
      description: 'Keep home and family on track',
      features: [
        'Sync unlimited devices',
        '10 GB monthly uploads',
        '200 MB max. note size',
        'Customize Home dashboard and access extra widgets',
        'Connect primary Google Calendar account',
        'Add due dates, reminders, and notifications to your tasks',
      ],
      buttonLabel: 'Get Started',
    },
    {
      title: 'Organization',
      price: '$49.99',
      description: 'Capture ideas and find them quickly',
      features: [
        'Sync unlimited devices',
        '10 GB monthly uploads',
        '200 MB max. note size',
        'Customize Home dashboard and access extra widgets',
        'Connect primary Google Calendar account',
        'Add due dates, reminders, and notifications to your tasks',
      ],
      buttonLabel: 'Get Started',
    },
  ];

  return (
    <section className="w-full bg-white py-12 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1440px] px-6 md:px-8 flex flex-col items-center">
        
        {/* Heading Section */}
        <div className="w-full text-center mb-16">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-[#4F9CF9]">
            Pricing
          </p>
          <h2 className="relative inline-block text-3xl md:text-5xl font-bold text-[#212529]">
            <span className="relative z-10">Choose the plan that fits your workflow</span>
            <span className="absolute left-1/2 bottom-1 h-3 md:h-4 w-3/4 md:w-[350px] -translate-x-1/2 translate-y-1 bg-[#FFE492]" />
          </h2>
        </div>

        {/* Responsive Grid/Carousel */}
        <div className="w-full relative">
          
          {/* Mobile View: Single Card visible at a time */}
          <div className="flex md:hidden flex-col items-center">
            <PlanCard 
              plan={plans[selectedPlan]} 
              active={true}
              onSelect={() => {}} 
            />
            
            {/* Pagination/Selector Dots for Mobile */}
            <div className="flex gap-4 mt-8">
              {plans.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedPlan(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${selectedPlan === idx ? 'bg-[#4F9CF9] scale-125' : 'bg-gray-300'}`}
                  aria-label={`Switch to ${plans[idx].title} plan`}
                />
              ))}
            </div>
          </div>

          {/* Desktop View: Grid Layout */}
          <div className="hidden md:grid grid-cols-3 gap-6 lg:gap-8 items-center">
            {plans.map((plan, index) => (
              <PlanCard
                key={plan.title}
                plan={plan}
                active={selectedPlan === index}
                onSelect={() => setSelectedPlan(index)}
              />
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}