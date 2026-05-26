"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Rohit Sharma",
    role: "Donor",
    text: "SevaConnect made it so easy to contribute to meaningful causes. I can finally see where my money goes.",
  },
  {
    name: "Ananya Patel",
    role: "Volunteer",
    text: "The transparency and updates on campaigns are truly impressive. Feels very trustworthy.",
  },
  {
    name: "Karan Mehta",
    role: "Supporter",
    text: "A beautiful blend of spirituality and technology. Proud to be part of this initiative.",
  },
];

export default function Testimonials() {
  return (
    <section className="section">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold"
        >
          What People Say About <span className="gradient-text">SevaConnect</span>
        </motion.h2>
        <p className="mt-6 text-gray-600">
          Real experiences from our donors and supporters.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white border shadow-md rounded-2xl p-8 text-left"
            >
              <p className="text-gray-600 italic">"{t.text}"</p>
              <div className="mt-6">
                <h4 className="font-semibold text-orange-600">
                  {t.name}
                </h4>
                <p className="text-sm text-gray-500">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}