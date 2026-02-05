"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-4
                 bg-black/30 backdrop-blur-lg shadow-md rounded-b-3xl"
    >
      <div className="text-white font-bold text-2xl">
        <Link href="/">Riffat</Link>
      </div>
      <ul className="hidden md:flex gap-8 text-white font-medium text-lg">
        <li className="hover:text-purple-400 transition-colors">
          <Link href="/">Home</Link>
        </li>
        <li className="hover:text-purple-400 transition-colors">
          <Link href="/about">About</Link>
        </li>
        <li className="hover:text-purple-400 transition-colors">
          <Link href="/contact">Contact</Link>
        </li>
      </ul>
      <div className="md:hidden text-white cursor-pointer">
        <div className="space-y-1">
          <span className="block w-6 h-0.5 bg-white rounded"></span>
          <span className="block w-6 h-0.5 bg-white rounded"></span>
          <span className="block w-6 h-0.5 bg-white rounded"></span>
        </div>
      </div>
    </motion.nav>
  );
}
