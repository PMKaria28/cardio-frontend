"use client";
import { HeartPulse, Info } from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-6">
        {/* Left Side: Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <HeartPulse className="h-8 w-8 text-red-500" />
          </motion.div>
          <span className="text-2xl font-bold bg-gradient-to-r from-red-500 to-crimson-600 bg-clip-text text-transparent">
            CardioAI
          </span>
        </Link>

        {/* Right Side: Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          <Link href="/" className="hover:text-red-400 transition-colors">Home</Link>
          <Link href="/predict" className="hover:text-red-400 transition-colors">Predict</Link>
          <Link href="/insights" className="hover:text-red-400 transition-colors">Insights</Link>
          
          {/* Disclaimer Tooltip */}
          <div className="relative group cursor-help flex items-center gap-1 text-xs text-gray-500 border border-gray-700 px-2 py-1 rounded-full">
            <Info size={14} />
            <span>Disclaimer</span>
            <div className="absolute top-10 right-0 w-64 p-3 bg-gray-900 border border-red-900/50 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-2xl z-50">
              <p className="text-[10px] leading-relaxed text-red-200">
                ⚠️ ⚠️ This prediction model is not for emergency use. Always consult a certified doctor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}