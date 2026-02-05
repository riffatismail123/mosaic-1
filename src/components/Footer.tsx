"use client";

import { FaWhatsapp, FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative z-10 bg-black/30 backdrop-blur-lg text-slate-200 py-8 mt-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding */}
        <div className="text-xl font-bold text-white">
          Riffat Ismail
        </div>

        {/* Social Links */}
        <div className="flex gap-6 text-white text-2xl">
          <a
            href="mailto:riffat@example.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-400 transition-colors"
            title="Email"
          >
            <FaEnvelope />
          </a>
          <a
            href="https://wa.me/923001234567"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-500 transition-colors"
            title="WhatsApp"
          >
            <FaWhatsapp />
          </a>
          <a
            href="https://www.linkedin.com/in/abc"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition-colors"
            title="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/abc"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition-colors"
            title="GitHub"
          >
            <FaGithub />
          </a>
        </div>

        {/* Copyright */}
        <div className="text-sm text-slate-100 text-center md:text-right">
          © 2026 Riffat Ismail. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
