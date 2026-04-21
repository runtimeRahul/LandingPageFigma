import React from "react";

export default function Sponsors() {
  return (
    <section className="w-full bg-[#F5F5F5] flex justify-center">
      <div className="w-full max-w-[1440px] px-8 py-[100px] text-center">
        <h2 className="relative inline-block text-5xl font-bold text-[#212529]">
          <span className="relative z-10">Our sponsors</span>
          <span className="absolute left-1/2 bottom-0 h-4 w-[220px] -translate-x-1/2 translate-y-2 bg-[#FFE492]" />
        </h2>

        <div className="mt-16 flex items-center justify-between">
          <img
            src="/Sponsors/Apple.png"
            alt="Apple"
            className="h-40 object-contain"
          />
          <img
            src="/Sponsors/MS.png"
            alt="Microsoft"
            className="h-40 object-contain"
          />
          <img
            src="Sponsors/Slack.png"
            alt="Slack"
            className="h-40 object-contain"
          />
          <img
            src="Sponsors/Google.png"
            alt="Google"
            className="h-40 object-contain"
          />
        </div>
      </div>
    </section>
  );
}