import React from 'react'

export default function PlanCards({ plan, active, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={
        `flex h-full flex-col justify-between rounded-[40px] border p-8 text-left shadow-[0_20px_60px_rgba(15,69,227,0.08)] transition duration-300 ` +
        (active
          ? 'border-transparent bg-[#F3F8FF] scale-105'
          : 'border-[#F7DD8D] bg-white')
      }
    >
      <div>
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[#4F9CF9]">
            {plan.title}
          </p>
          <p className="mt-5 text-5xl font-bold text-[#0B2E63]">
            {plan.price}
          </p>
          <p className="mt-3 text-base text-[#4F617A]">
            {plan.description}
          </p>
        </div>

        <ul className="mb-8 space-y-4 text-left">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm text-[#212529]">
              <span className="mt-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#E8F2FF] text-[#1170FF]">
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <span
        className={
          `inline-flex w-full items-center justify-center rounded-full px-6 py-3 text-base font-semibold transition ` +
          (active
            ? 'bg-[#4F9CF9] text-white hover:bg-[#2375F4]'
            : 'border border-[#F7DD8D] bg-white text-[#212529] hover:bg-[#FEF7E3]')
        }
      >
        {plan.buttonLabel}
      </span>
    </button>
  )
}
