"use client";

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md shadow z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <h1 className="text-2xl font-bold gradient-text">
          SevaConnect
        </h1>
        <div className="hidden md:flex gap-8 items-center">
          <a href="#about" className="hover:text-orange-500">About</a>
          <a href="#campaigns" className="hover:text-orange-500">Campaigns</a>
          <a href="#impact" className="hover:text-orange-500">Impact</a>
          <a href="#contact" className="hover:text-orange-500">Contact</a>
          <a href="#contact" className="bg-orange-500 text-white px-5 py-2 rounded-full inline-flex">
            Donate
          </a>
        </div>
      </div>
    </nav>
  );
}