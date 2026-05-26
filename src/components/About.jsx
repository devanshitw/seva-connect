"use client";

import { motion } from "framer-motion";

const items = [
  {
    title: "Transparency",
    desc: "Every donation is tracked and clearly shown to donors.",
  },
  {
    title: "Verified Causes",
    desc: "We ensure only trusted and verified campaigns are listed.",
  },
  {
    title: "Real Impact",
    desc: "Your contribution directly supports real-world change.",
  },
];

export default function About() {
  return (
    <section id="about" className="section bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold"
        >
          Our <span className="gradient-text">Mission</span>
        </motion.h2>
        <p className="mt-6 text-gray-600 max-w-3xl mx-auto">
          We bridge spirituality and social service through a modern digital platform
          that enables transparent and impactful giving.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {items.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-2xl shadow-md bg-orange-50 border border-orange-100"
            >
              <h3 className="text-xl font-semibold text-orange-600">
                {item.title}
              </h3>
              <p className="mt-3 text-gray-600">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}