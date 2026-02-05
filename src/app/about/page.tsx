"use client";

import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Image from "next/image";

export default function About() {
  return (
    <div
      className="min-h-screen relative flex flex-col
                 bg-[url('https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?q=80&w=1920')]
                 bg-cover bg-center bg-no-repeat px-6 md:px-20 py-20"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm z-0"></div>

      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-center flex-1 gap-10">
        {/* Small Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="shrink-0"
        >
          <Image
            src="/riffat.jpg"
            alt="Riffat Ismail"
            width={200}
            height={250}
            className="rounded-2xl shadow-xl object-cover w-32 md:w-48 mx-auto"
          />
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          className="max-w-xl text-center md:text-left space-y-4 md:space-y-6"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            About Me
          </h1>
          <p className="text-md md:text-lg text-slate-200 leading-relaxed font-serif">
            I am <span className="text-purple-400 font-semibold">Riffat Ismail</span>, an AI enthusiast and member of AI-PAIB. I guide aspiring PhD students and researchers to navigate their academic journeys successfully.
          </p>
          <p className="text-md md:text-lg text-slate-200 leading-relaxed font-serif">
            With experience in AI and data-driven solutions, I help students design research methodologies, analyze complex topics, and achieve academic excellence.
          </p>
          <p className="text-md md:text-lg text-slate-200 leading-relaxed font-serif">
            Outside research, I enjoy exploring new technologies, mentoring young talents, and creating projects that bridge theory and practical applications.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
