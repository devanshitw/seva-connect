"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="section bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="mt-4 text-gray-600">
            Have questions or want to start a campaign? We are here to help.
          </p>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-12 mt-14">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <Mail className="text-orange-500" />
              <span>support@sevaconnect.org</span>
            </div>
            <div className="flex items-center gap-4">
              <Phone className="text-orange-500" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-4">
              <MapPin className="text-orange-500" />
              <span>India</span>
            </div>
            <div className="mt-8 p-6 rounded-2xl bg-orange-50 border border-orange-100">
              <h3 className="text-xl font-semibold">
                Start a Campaign Today
              </h3>
              <p className="text-gray-600 mt-2">
                Raise funds for spiritual or social causes with full transparency.
              </p>
              <a
                href="#contact-form"
                className="mt-4 inline-flex bg-orange-500 text-white px-6 py-2 rounded-full"
              >
                Create Campaign
              </a>
            </div>
          </div>
          <motion.form
            id="contact-form"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white shadow-md border rounded-2xl p-8 space-y-4"
          >
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full border p-3 rounded-lg"
            />
            <button
              type="submit"
              className="w-full bg-orange-500 text-white py-3 rounded-lg"
            >
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}