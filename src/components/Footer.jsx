"use client";

import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#111827] text-white">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-10">
          <div>
            <h2 className="text-2xl font-bold gradient-text">
              SevaConnect
            </h2>
            <p className="mt-4 text-gray-300">
              Connecting spirituality and social impact through transparent digital seva.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2 text-gray-300">
              <li><a href="#about">About</a></li>
              <li><a href="#campaigns">Campaigns</a></li>
              <li><a href="#impact">Impact</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Contact</h3>
            <p className="mt-4 text-gray-300">
              support@sevaconnect.org
            </p>
            <p className="text-gray-300">+91 98765 43210</p>
          </div>
        </div>
        <div className="mt-10 border-t border-gray-700 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
          <p>
            © {new Date().getFullYear()} SevaConnect. All rights reserved.
          </p>
          <p className="flex items-center gap-1 mt-2 md:mt-0">
            Made with <Heart size={16} className="text-red-500" /> for humanity
          </p>
        </div>
      </div>
    </footer>
  );
}