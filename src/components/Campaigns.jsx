"use client";

import { motion } from "framer-motion";

const campaigns = [
  {
    title: "Temple Renovation",
    progress: 70,
    amount: "₹7,00,000 raised",
  },
  {
    title: "Gau Seva Support",
    progress: 55,
    amount: "₹5,50,000 raised",
  },
  {
    title: "Food Distribution",
    progress: 85,
    amount: "₹8,50,000 raised",
  },
];

export default function Campaigns() {
  return (
    <section id="campaigns" className="section">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold">
          Active <span className="gradient-text">Campaigns</span>
        </h2>
        <p className="mt-4 text-gray-600">
          Support ongoing spiritual and social initiatives
        </p>
        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {campaigns.map((c, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="bg-white shadow-md rounded-2xl p-6 border"
            >
              <h3 className="text-xl font-semibold">{c.title}</h3>
              <div className="w-full bg-gray-200 h-2 rounded-full mt-4">
                <div
                  className="bg-orange-500 h-2 rounded-full"
                  style={{ width: `${c.progress}%` }}
                />
              </div>
              <p className="mt-4 text-gray-600">{c.amount}</p>
              <a
                href="#contact"
                className="mt-4 inline-flex w-full justify-center bg-orange-500 text-white py-2 rounded-full"
              >
                Donate Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}