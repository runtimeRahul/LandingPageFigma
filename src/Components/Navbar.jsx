import React, { useState } from 'react'

const navItems = ['Products', 'Solutions', 'Resources', 'Pricing']

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm shadow-slate-100">
      <div className="mx-auto flex h-23 max-w-360 items-center justify-between px-4">
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#4F9CF9] text-[#043873] font-bold text-lg">
            R
          </div>
          <span className="text-lg font-semibold tracking-tight text-slate-950">Ritepace</span>
        </a>

        {/*laptop view*/}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6 text-sm font-medium text-slate-700">
            {navItems.map((item) => (
              <li key={item}>
                <a href="#" className="inline-flex items-center gap-1 transition hover:text-slate-950">
                  <span>{item}</span>
                  {item !== 'Pricing' && (
                    <svg className="h-3 w-3 text-slate-500" viewBox="0 0 10 6" aria-hidden="true">
                      <path d="M0 0l5 6 5-6H0z" fill="currentColor" />
                    </svg>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="#" className="rounded-full bg-[#FFE492] px-4 py-2 text-sm font-semibold text-[#123978] transition hover:bg-[#F8DE8F]">
            Login
          </a>
          <a href="#" className="rounded-full bg-[#4F9CF9] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2375F4]">
            Try Riitepace free
          </a>
        </div>

        <div className="md:hidden text-2xl cursor-pointer" onClick={() => setOpen(!open)}>
          ☰
        </div>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4">
          {/*Mobile View*/}
          <ul className="flex flex-col gap-4 text-sm font-medium text-slate-700">
            {navItems.map((item) => (
              <li key={item}>
                <a href="#" className="inline-flex items-center gap-1">
                  <span>{item}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-col gap-3">
            <a href="#" className="rounded-full bg-[#FFE492] px-4 py-2 text-sm font-semibold text-[#123978] text-center">
              Login
            </a>
            <a href="#" className="rounded-full bg-[#4F9CF9] px-4 py-2 text-sm font-semibold text-white text-center">
              Try Riitepace free
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}