"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import campaign1 from "../images/campaign1.jpg";
import campaign2 from "../images/campaign2.jpg";


const campaigns = [
  {
    title: "Temple Renovation",
    progress: 70,
    amount: "₹7,00,000 raised",
     image: campaign1,
  },
  {
    title: "Gau Seva Support",
    progress: 55,
    amount: "₹5,50,000 raised",
    image: campaign2,
  },
  {
    title: "Food Distribution",
    progress: 85,
    amount: "₹8,50,000 raised",
    image: "https://plus.unsplash.com/premium_photo-1682092588009-51eacb1d03ce?w=600",
  },
];

export default function Hero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % campaigns.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="min-h-screen flex items-center section pt-32">
      <div className="grid md:grid-cols-2 gap-12 max-w-7xl mx-auto items-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Connecting Hearts Through <span className="gradient-text">Digital Seva</span>
          </h1>
          <p className="mt-6 text-gray-600 text-lg">
            Support verified spiritual and social causes with transparency and real impact.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="#campaigns"
              className="inline-flex justify-center bg-orange-500 text-white px-6 py-3 rounded-full"
            >
              Start Donation
            </a>
            <a
              href="#campaigns"
              className="inline-flex justify-center border border-orange-500 text-orange-500 px-6 py-3 rounded-full"
            >
              Explore Campaigns
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative rounded-3xl shadow-2xl overflow-hidden"
        >
         <div className="relative w-full h-[420px] md:h-[500px]">
            <img
                src={
                typeof campaigns[active].image === "string"
                    ? campaigns[active].image
                    : campaigns[active].image.src
                }
                alt={campaigns[active].title}
                className="w-full h-full object-cover"
            />
            </div>
          <div className="absolute inset-0 bg-black/25" />
          <div className="absolute bottom-6 left-6 right-6 p-4 rounded-3xl bg-white/95 backdrop-blur-sm">
            <h3 className=" text-3xl font-bold text-slate-900">{campaigns[active].title}</h3>
            <p className="mt-2 text-gray-600">{campaigns[active].amount}</p>
            <div className="mt-4 w-full bg-gray-200 h-2 rounded-full overflow-hidden">
              <div
                className="bg-orange-500 h-2 rounded-full"
                style={{ width: `${campaigns[active].progress}%` }}
              />
            </div>
            <div className="mt-4 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setActive((prev) => (prev - 1 + campaigns.length) % campaigns.length)}
                className="rounded-full border border-slate-300 px-4 py-2 text-sm text-slate-800"
              >
                Prev
              </button>
              <button
                type="button"
                onClick={() => setActive((prev) => (prev + 1) % campaigns.length)}
                className="rounded-full bg-orange-500 text-white px-4 py-2 text-sm"
              >
                Next
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}