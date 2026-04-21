import React from 'react'

export default function Data() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-12 px-8 py-[100px] lg:flex-row">

        <div className="flex w-full max-w-2xl flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className="relative inline-block text-5xl font-bold text-[#212529] leading-tight mb-6 max-w-3xl">
            <span className="relative z-10">100% your data</span>
            <span className="absolute left-0 bottom-0 h-5 w-full bg-[#FFE492]" />
          </h1>

          <p className="text-lg text-[#212529] mb-8 max-w-xl">
            The app is open source and your notes are saved to an open format, so you'll always have access to them. Uses End-To-End Encryption (E2EE) to secure your notes and ensure no-one but yourself can access them.
          </p>

          <button className="bg-[#4F9CF9] px-8 py-3 text-base font-semibold text-white hover:bg-[#2375F4] transition">
            Read more
          </button>
        </div>

        <div className="flex w-full max-w-xl items-center justify-center">
          <div className="relative w-[680px] h-[420px] bg-[#F8FAFC] overflow-hidden">

            <svg viewBox="0 0 680 420" className="absolute inset-0 w-full h-full">

              <path
                d="M100 300 A240 200 0 0 1 580 300"
                fill="none"
                stroke="#93C5FD"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="1 10"
              />
              
              {/*Bottom Line*/}
              <line
                x1="100"
                y1="300"
                x2="580"
                y2="300"
                stroke="#93C5FD"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="1 10"
              />

              {/*left V*/}
              <line
                x1="340"
                y1="300"
                x2="230"
                y2="120"
                stroke="#93C5FD"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="1 10"
              />

              {/*right V*/}
              <line
                x1="340"
                y1="300"
                x2="450"
                y2="120"
                stroke="#93C5FD"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray="1 10"
              />

              <circle cx="230" cy="120" r="5" fill="#93C5FD" />
              <circle cx="450" cy="120" r="5" fill="#93C5FD" />
              <circle cx="340" cy="300" r="5" fill="#93C5FD" />
              <circle cx="575" cy="300" r="5" fill="#93C5FD" />

            </svg>

            <div className="absolute left-1/2 top-[65%] -translate-x-1/2 -translate-y-1/2">
              <div className="h-[80px] w-[80px] border-2 border-dashed bg-[#4F9CF9] text-[#043873] border-blue-300 rounded-xl flex items-center justify-center shadow-sm">
                <div className="font-bold text-lg">R</div>
              </div>
            </div>

            <div className="absolute left-[32%] top-[26%] w-[60px] h-[60px] bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-500 text-xl">
              🔑
            </div>

            <div className="absolute right-[32%] top-[26%] w-[60px] h-[60px] bg-white rounded-xl shadow-sm flex items-center justify-center text-yellow-400 text-xl">
              💰
            </div>

            <div className="absolute left-[6%] top-[60%] w-[60px] h-[60px] bg-white rounded-xl shadow-sm flex items-center justify-center text-yellow-400 text-xl">
              🛡️
            </div>

            <div className="absolute right-[6%] top-[60%] w-[60px] h-[60px] bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-500 text-xl">
              🔒
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}