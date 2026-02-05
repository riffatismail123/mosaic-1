"use client";

import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function ContactPage() {
  return (
    <div
      className="min-h-screen flex items-center justify-center
                 bg-[url('/wallpaper.jpg')] bg-cover bg-center bg-no-repeat px-4"
    >
      {/* Glassmorphism Card */}
      <motion.div
        className="relative max-w-xl w-full bg-white/70 dark:bg-slate-800/80 backdrop-blur-md rounded-3xl shadow-2xl p-8 md:p-12"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-4xl font-extrabold text-center text-purple-600 dark:text-purple-400">
          Contact
        </h1>
        <p className="mt-4 text-center text-slate-700 dark:text-slate-300">
          Prefer instant messaging? Reach me directly on WhatsApp for quick responses and collaboration.
        </p>

        <motion.a
          href="https://wa.me/923001234567"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 flex items-center justify-center space-x-3 bg-green-500 hover:bg-green-600 text-white font-bold py-4 rounded-xl shadow-lg transition-colors"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaWhatsapp className="w-6 h-6" />
          <span>Chat on WhatsApp</span>
        </motion.a>

        <form className="mt-8 flex flex-col space-y-5">
          <motion.input
            type="text"
            placeholder="Your Name"
            className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            whileFocus={{ scale: 1.02, borderColor: "#A78BFA" }}
          />
          <motion.input
            type="text"
            placeholder="Your Message"
            className="w-full p-4 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
            whileFocus={{ scale: 1.02, borderColor: "#A78BFA" }}
          />
          <motion.button
            type="submit"
            className="bg-purple-600 dark:bg-purple-500 text-white font-bold py-4 rounded-xl hover:bg-purple-700 dark:hover:bg-purple-600 transition-colors shadow-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
