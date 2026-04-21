import React from "react";

export default function Teamsup() {
  return (
    <section className="w-full bg-[#0B3B73] flex justify-center overflow-hidden">
      <div className="relative w-full max-w-[1440px] px-6 py-12 md:py-24 lg:py-[120px] flex flex-col lg:flex-row items-center justify-between gap-12">
        
        <div className="relative w-full max-w-[640px] aspect-[640/520] scale-75 sm:scale-90 md:scale-100">
          <svg viewBox="0 0 640 520" className="absolute inset-0 w-full h-full">
            <circle 
              cx="235"   
              cy="370"    
              r="150"
              fill="none" 
              stroke="#FFFFFF" 
              strokeDasharray="6 10" 
              strokeWidth="2" 
            />
            <circle 
              cx="435"   
              cy="370"    
              r="150"
              fill="none" 
              stroke="#FFFFFF" 
              strokeDasharray="6 10" 
              strokeWidth="2" 
            />
            <circle 
              cx="335"   
              cy="250"    
              r="150"
              fill="none" 
              stroke="#FFFFFF" 
              strokeDasharray="6 10" 
              strokeWidth="2" 
            />
          </svg>

          <div className="absolute left-[52%] top-[67%] -translate-x-1/2 -translate-y-1/2 bg-[#4F9CF9] text-[#043873] rounded-2xl w-16 h-16 md:w-20 md:h-20 flex items-center justify-center shadow-lg font-bold text-2xl z-10">
            R
          </div>

          <div className="absolute left-[10%] top-[65%] bg-white p-2 md:p-3 shadow-md rounded-lg">
            <img src="/oulook.jpeg" className="h-5 md:h-6" alt="Outlook" />
          </div>

          <div className="absolute left-[25%] top-[40%] bg-white p-2 md:p-3 shadow-md rounded-lg">
            <img src="/dropbox.jpeg" className="h-5 md:h-6" alt="Dropbox" />
          </div>

          <div className="absolute left-[48%] bottom-[5%] bg-white p-2 md:p-3 shadow-md rounded-lg">
            <img src="/calender.jpeg" className="h-5 md:h-6" alt="Calendar" />
          </div>

          <div className="absolute right-[43%] top-[16%] bg-white p-2 md:p-3 shadow-md rounded-lg">
            <img src="/gmail.jpeg" className="h-5 md:h-6" alt="Gmail" />
          </div>

          <div className="absolute right-[5%] top-[65%] bg-white p-2 md:p-3 shadow-md rounded-lg">
            <img src="/drive.jpeg" className="h-5 md:h-6" alt="Drive" />
          </div>

          <div className="absolute right-[22%] top-[40%] bg-white p-2 md:p-3 shadow-md rounded-lg">
            <img src="/slack.png" className="h-5 md:h-6" alt="Slack" />
          </div>
        </div>

        <div className="w-full lg:max-w-[600px] text-white text-center lg:text-left flex flex-col items-center lg:items-start">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[56px] font-bold leading-[1.1] mb-6">
            Work with Your Favorite Apps Using Ritespace
          </h1>
          <p className="text-base md:text-lg opacity-80 mb-8 max-w-[520px]">
            Ritespace teams up with your favorite software. Integrate with over
            1000+ apps with Zapier to have all the tools you need for your
            project success.
          </p>
          <button className="bg-[#4F9CF9] px-8 py-3 rounded-md font-semibold hover:bg-[#2375F4] transition w-fit">
            Read more
          </button>
        </div>

      </div>
    </section>
  );
}