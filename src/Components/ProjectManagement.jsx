import React from 'react'

export default function ProjectManagemet() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-12 px-8 py-[100px] lg:flex-row">
        <div className="flex w-full max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="relative inline-block text-5xl font-bold text-[#212529] leading-tight mb-6 max-w-3xl">
            <span className="relative z-10 display-block">Project <br/>Management</span>
            <span className="absolute left-0 bottom-0 h-5 w-full rounded-full bg-[#FFE492]" />
          </h1>
          <p className="text-lg text-[#212529] mb-8 max-w-xl">
            Images, videos, PDFs and audio files are supported. Create math expressions and diagrams directly from the app. Take photos with the mobile app and save them to a note.
          </p>
          <button className="rounded-full bg-[#4F9CF9] px-8 py-3 text-base font-semibold text-white transition hover:bg-[#2375F4]">
            Get started 
          </button>
        </div>

        <div className="flex w-full max-w-xl items-center justify-center">
          <div className="h-[456px] w-[685px] rounded-[40px] bg-[#D8E8FF]" />
        </div>
      </div>
    </section>
  )
}
