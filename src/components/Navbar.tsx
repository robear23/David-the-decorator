"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-brand-100 ${
        isScrolled ? "py-3 shadow-md" : "py-5 shadow-sm"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="relative z-50 flex items-center gap-3 outline-none focus:outline-none">
          <div className="relative h-16 w-16 md:h-20 md:w-20 shrink-0">
            <Image
              src="/logo.png"
              alt="David The Decorator Logo"
              fill
              className="object-contain object-center"
              priority
            />
          </div>
          <span className="text-xl md:text-2xl font-extrabold text-brand-900 tracking-tight whitespace-nowrap">
            David the Decorator
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="#services" className="font-semibold text-brand-800 hover:text-accent-600 transition-colors">
            Services
          </Link>
          <Link href="#portfolio" className="font-semibold text-brand-800 hover:text-accent-600 transition-colors">
            Portfolio
          </Link>
          <Link href="#estimator" className="font-semibold text-brand-800 hover:text-accent-600 transition-colors">
            Get a Quote
          </Link>
          
          <a
            href="tel:+447542035841"
            className="flex items-center gap-2 bg-accent-600 hover:bg-accent-700 text-white px-6 py-3 rounded-full font-bold transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            <Phone size={18} />
            <span>07542 035841</span>
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden z-50 p-2 text-brand-800 bg-white/50 rounded-lg backdrop-blur-sm"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Nav Overlay */}
        <div
          className={`fixed inset-0 bg-white z-40 flex flex-col pt-28 px-6 gap-6 transition-transform duration-300 ease-in-out md:hidden ${
            mobileMenuOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <Link 
            href="#services" 
            className="text-2xl font-bold text-brand-800 border-b border-brand-100 pb-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </Link>
          <Link 
            href="#portfolio" 
            className="text-2xl font-bold text-brand-800 border-b border-brand-100 pb-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            Portfolio
          </Link>
          <Link 
            href="#estimator" 
            className="text-2xl font-bold text-brand-800 border-b border-brand-100 pb-4"
            onClick={() => setMobileMenuOpen(false)}
          >
            Get a Quote
          </Link>
        </div>
      </div>
    </header>
  );
}
