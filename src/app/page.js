'use client';

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Campaigns from "../components/Campaigns";
import Impact from "../components/Impact";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Campaigns />
      <Impact />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}