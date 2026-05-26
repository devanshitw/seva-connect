"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "₹2.4Cr+",
    label: "Total Donations",
  },
  {
    value: "50,000+",
    label: "Happy Donors",
  },
  {
    value: "120+",
    label: "Active Campaigns",
  },
  {
    value: "98%",
    label: "Success Rate",
  },
];

export default function Impact() {
  return (
    <section id="impact" className="section bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold"
        >
          Our <span className="gradient-text">Impact</span>
        </motion.h2>
        <p className="mt-6 text-gray-600">
          Real numbers that reflect real change in society.
        </p>
        <div className="grid md:grid-cols-4 gap-8 mt-14">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="p-8 rounded-2xl shadow-md border bg-orange-50"
            >
              <h3 className="text-3xl font-bold text-orange-600">
                {item.value}
              </h3>
              <p className="mt-2 text-gray-600">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}