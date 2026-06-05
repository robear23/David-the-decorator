"use client";

import { Star, ShieldCheck, CheckCircle } from "lucide-react";

export default function TrustRibbon() {
  return (
    <section className="py-12 bg-white border-b border-brand-100 relative z-20 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)]">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-around gap-8 text-brand-700">
          
          <div className="flex items-center gap-4 group">
            <div className="w-14 h-14 bg-accent-50 rounded-2xl flex items-center justify-center text-accent-600 group-hover:bg-accent-600 group-hover:text-white transition-colors duration-300">
              <ShieldCheck size={28} />
            </div>
            <div>
              <p className="font-bold text-lg text-brand-900">Fully Insured</p>
              <p className="text-sm font-medium">£5M Public Liability</p>
            </div>
          </div>

          <div className="hidden md:block w-px h-12 bg-brand-200"></div>

          <div className="flex items-center gap-4 group">
            <div className="w-14 h-14 bg-accent-50 rounded-2xl flex items-center justify-center text-accent-600 group-hover:bg-accent-600 group-hover:text-white transition-colors duration-300">
              <Star size={28} />
            </div>
            <div>
              <div className="flex text-accent-500 mb-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <p className="text-sm font-bold text-brand-900">5.0 / 5 Average Rating</p>
            </div>
          </div>

          <div className="hidden md:block w-px h-12 bg-brand-200"></div>

          <div className="flex items-center gap-4 group">
            <div className="w-14 h-14 bg-accent-50 rounded-2xl flex items-center justify-center text-accent-600 group-hover:bg-accent-600 group-hover:text-white transition-colors duration-300">
              <CheckCircle size={28} />
            </div>
            <div>
              <p className="font-bold text-lg text-brand-900">100% Guaranteed</p>
              <p className="text-sm font-medium">Flawless Finish Promise</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
