import React from 'react'

export default function WorkTogether() {
  return (
    <section className="w-full bg-white overflow-hidden">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-12 px-6 py-16 md:px-8 md:py-[100px] lg:flex-row">
        
        <div className="relative w-full max-w-[500px] lg:max-w-xl aspect-square flex items-center justify-center scale-75 sm:scale-90 md:scale-100">
          <div className="relative h-full w-full rounded-[40px] bg-white">
            <div className="absolute left-1/2 top-1/2 h-[90%] w-[90%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#A8D5FF]" />
            <div className="absolute left-1/2 top-1/2 h-[65%] w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#A8D5FF]" />
            <div className="absolute left-1/2 top-1/2 h-[40%] w-[40%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#A8D5FF]" />
            
            <div className="absolute left-1/2 top-1/2 h-16 w-16 md:h-20 md:w-20 -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white shadow-xl flex items-center justify-center z-10">
              <span className="text-2xl font-bold text-[#4F9CF9]">R</span>
            </div>

            <div className="absolute left-[20%] top-[15%] h-10 w-10 md:h-12 md:w-12 rounded-full bg-[#FFDC4D]" />
            <div className="absolute right-[20%] top-[15%] h-10 w-10 md:h-12 md:w-12 rounded-full bg-[#37A3FF]" />
            <div className="absolute left-[20%] bottom-[15%] h-10 w-10 md:h-12 md:w-12 rounded-full bg-[#37A3FF]" />
            <div className="absolute right-[20%] bottom-[15%] h-10 w-10 md:h-12 md:w-12 rounded-full bg-[#00CA75]" />
            <div className="absolute left-[40%] top-[5%] h-10 w-10 md:h-12 md:w-12 rounded-full bg-[#00CA75]" />
            <div className="absolute left-[10%] top-[45%] h-10 w-10 md:h-12 md:w-12 rounded-full bg-[#37A3FF]" />
            <div className="absolute right-[10%] top-[45%] h-10 w-10 md:h-12 md:w-12 rounded-full bg-[#37A3FF]" />
            <div className="absolute left-[40%] bottom-[5%] h-10 w-10 md:h-12 md:w-12 rounded-full bg-[#FFBF60]" />
          </div>
        </div>

        <div className="flex w-full max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
          <h2 className="relative inline-block text-3xl md:text-5xl lg:text-6xl font-bold text-[#212529] leading-tight mb-6">
            <span className="relative z-10">Work together</span>
            <span className="absolute left-0 bottom-1 h-3 md:h-5 w-full rounded-full bg-[#FFE492]" />
          </h2>
          <p className="text-base md:text-lg text-[#212529] mb-8 max-w-xl opacity-90">
            With Ritespace, share your notes with your colleagues and collaborate on them.
            You can also publish a note to the internet and share the URL with others.
          </p>
          <button className="rounded-full bg-[#4F9CF9] px-8 py-3 text-base font-semibold text-white transition hover:bg-[#2375F4] active:scale-95">
            Try it now
          </button>
        </div>

      </div>
    </section>
  )
}