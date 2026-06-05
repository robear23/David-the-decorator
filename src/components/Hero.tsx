"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden hero-gradient">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover"
        src="/hero-video.mp4"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Dark tint overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />

      {/* Abstract Shape Overlay */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] rounded-full bg-accent-400 blur-3xl mix-blend-overlay"></div>
        <div className="absolute -bottom-[20%] -left-[10%] w-[60%] h-[60%] rounded-full bg-accent-500 blur-3xl mix-blend-overlay"></div>
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block py-1.5 px-4 rounded-full bg-brand-800/50 text-accent-400 font-bold tracking-wide text-sm mb-6 border border-brand-700 backdrop-blur-md shadow-lg">
              GLASGOW&apos;S PREMIER PAINTERS & DECORATORS
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-8 tracking-tight">
              Flawless finishes for homes that <span className="text-accent-400">demand quality.</span>
            </h1>
            <p className="text-xl md:text-2xl text-brand-200 mb-12 max-w-3xl mx-auto leading-relaxed">
              We bring spaces to life with exceptional craftsmanship, premium materials, and a commitment to perfection.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-5 justify-center mb-16"
          >
            <a
              href="#estimator"
              className="bg-accent-600 hover:bg-accent-500 text-white px-10 py-5 rounded-2xl font-bold text-xl text-center transition-all shadow-[0_0_30px_rgba(2,132,199,0.5)] hover:shadow-[0_0_40px_rgba(2,132,199,0.7)] transform hover:-translate-y-1"
            >
              Get a Free Quote
            </a>
            <a
              href="#portfolio"
              className="bg-brand-800/50 hover:bg-brand-800/80 backdrop-blur-md border border-brand-600 text-white px-10 py-5 rounded-2xl font-bold text-xl text-center transition-all transform hover:-translate-y-1"
            >
              View Our Work
            </a>
          </motion.div>

          {/* Trust Signals */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-8 text-base md:text-lg font-semibold text-brand-100 bg-brand-900/40 p-6 rounded-3xl backdrop-blur-sm border border-brand-700/50 inline-flex mx-auto"
          >
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-accent-400" size={24} />
              <span>Fully Qualified</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-accent-400" size={24} />
              <span>Fully Insured</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-accent-400" size={24} />
              <span>5-Star Rated</span>
            </div>
          </motion.div>
        </div>
      </div>
      
    </section>
  );
}
