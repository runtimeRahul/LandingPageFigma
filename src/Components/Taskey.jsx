import React from 'react'

export default function Taskey() {
  return (
    <section className="relative w-full bg-[#043873] text-white overflow-hidden">
      <div className="absolute left-0 top-0 h-full w-full pointer-events-none" style={{ background: 'radial-gradient(circle at top left, rgba(79,156,249,0.25), transparent 30%)' }} />
      <div className="absolute right-0 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#4F9CF9]/20 pointer-events-none" />

      <div className="mx-auto flex max-w-screen-2xl flex-col items-center justify-center px-8 py-24 text-center">
        <div className="relative z-10 flex w-full max-w-4xl flex-col items-center gap-8">
          <h1 className="text-5xl font-bold leading-tight sm:text-6xl">
                Your work, everywhere{" "}
                
                <span className="relative inline-block">
                    you are
                    <span className="absolute left-0 bottom-0 h-3 w-full rounded-full bg-[#4F9CF9] -z-10"></span>
                </span>
            </h1>
          <p className="max-w-3xl text-base leading-8 text-[#E7F2FF] sm:text-lg">
            Access your notes from your computer, phone or tablet by synchronising with various services, including Ritespace, Dropbox and OneDrive. The app is available on Windows, macOS, Linux, Android and iOS. A terminal app is also available!
          </p>
          <button className="bg-[#4F9CF9] px-8 py-3 text-base font-semibold text-white transition hover:bg-[#2375F4]">
            Try Taskey
          </button>
        </div>
      </div>
    </section>
  )
}
