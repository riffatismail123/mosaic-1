"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <div
      className="relative flex flex-col min-h-screen items-center justify-center
                 bg-[url('https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?q=80&w=1920')]
                 bg-cover bg-center bg-no-repeat px-4"
    >
      {/* Glass overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0"></div>

      <motion.figure
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative flex flex-col md:flex-row bg-white/80 dark:bg-slate-900/80 rounded-3xl p-6 md:p-0 shadow-2xl max-w-4xl mx-auto z-10"
      >
        {/* Animated Image */}
        <motion.img
          src="/riffat.jpg"
          alt="Riffat Ismail"
          width={670}
          height={850}
          className="w-36 h-36 md:w-56 md:h-auto md:rounded-l-3xl rounded-full mx-auto object-cover"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Content */}
        <div className="pt-6 md:p-10 text-center md:text-left space-y-6">
          <motion.blockquote
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-lg md:text-xl font-serif text-slate-800 dark:text-slate-200 leading-relaxed"
          >
            Keep smiling — every day is a new day full of adventures. Explore it, face it, and truly live it.
          </motion.blockquote>

          <motion.figcaption
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="font-medium"
          >
            <div className="text-purple-600 dark:text-purple-400 text-xl md:text-2xl font-semibold">
              Riffat Ismail
            </div>
            <div className="text-slate-600 dark:text-slate-400 text-md md:text-lg">
              AI Member, AI-PAIB
            </div>
          </motion.figcaption>
        </div>
      </motion.figure>
    </div>
  );
}
