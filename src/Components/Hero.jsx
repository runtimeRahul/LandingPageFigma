import React from 'react'

export default function Hero() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-12 px-8 py-[100px] lg:flex-row">
        <div className="flex w-full max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="text-5xl font-bold text-[#4F9CF9] leading-tight mb-6 max-w-3xl">
            Get more done with RiteSpace
          </h1>
          <p className="text-lg text-[#4f9CF9] mb-8 max-w-xl">
            Project management software that enables your teams to collaborate, plan, analyze and manage everyday tasks
          </p>
          <button className="rounded-full bg-[#4F9CF9] px-8 py-3 text-base font-semibold text-white transition hover:bg-[#2375F4]">
             Try RiteSpace for free
          </button>
        </div>

        <div className="flex w-full max-w-xl items-center justify-center">
          <div className="h-[456px] w-[685px] rounded-[40px] bg-[#D8E8FF]" />
        </div>
      </div>
    </section>
  )
}
