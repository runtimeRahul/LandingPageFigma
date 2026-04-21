import React from "react";
import { FaArrowRight, FaFacebookF, FaTwitter, FaLinkedinIn, FaGlobe } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-[#0B3B73] flex justify-center">
      <div className="w-full max-w-[1440px] px-8 py-[100px] text-white">

        <div className="grid grid-cols-1 md:grid-cols-5 gap-12">
          
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-6 h-6 bg-white rounded-sm"></div>
              <span className="text-xl font-semibold">Ritespace</span>
            </div>
            <p className="text-sm text-blue-100 leading-relaxed max-w-[220px]">
              Ritespace was created for the new ways we live and work. We make a better workspace around the world
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-3 text-blue-100 text-sm">
              <li className="text-[#FFD35A]">Overview</li>
              <li>Pricing</li>
              <li>Customer stories</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-3 text-blue-100 text-sm">
              <li>Blog</li>
              <li>Guides & tutorials</li>
              <li>Help center</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-3 text-blue-100 text-sm">
              <li>About us</li>
              <li>Careers</li>
              <li>Media kit</li>
            </ul>
          </div>

          <div>
            <h4 className="text-2xl font-semibold mb-4">Try It Today</h4>
            <p className="text-sm text-blue-100 mb-6 max-w-[240px]">
              Get started for free. Add your whole team as your needs grow.
            </p>
            <button className="flex items-center gap-2 bg-[#4F9CF9] px-6 py-3 rounded-md text-white font-medium hover:bg-[#2375F4] transition">
              Start today <FaArrowRight />
            </button>
          </div>

        </div>

        <div className="mt-16 border-t border-blue-400/30 pt-6 flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-blue-100">

          <div className="flex items-center gap-6 flex-wrap">
            <div className="flex items-center gap-2 cursor-pointer">
              <FaGlobe />
              English
              <span>▾</span>
            </div>
            <span>Terms & privacy</span>
            <span>Security</span>
            <span>Status</span>
            <span>©2021 Ritespace LLC.</span>
          </div>

          <div className="flex items-center gap-6 text-white">
            <FaFacebookF className="cursor-pointer" />
            <FaTwitter className="cursor-pointer" />
            <FaLinkedinIn className="cursor-pointer" />
          </div>

        </div>

      </div>
    </footer>
  );
}