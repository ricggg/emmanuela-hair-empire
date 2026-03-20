"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Crown } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Services", href: "/services" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-primary/95 backdrop-blur-xl shadow-lg shadow-black/30 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-gradient-to-br from-gold to-rose rounded-xl flex items-center justify-center shadow-lg shadow-gold/25">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                Emmanuela
              </span>
              <span className="text-[10px] sm:text-xs text-gold font-semibold tracking-[0.15em] uppercase -mt-0.5">
                Hair Empire
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-gray hover:text-gold transition-colors duration-300 font-medium text-sm"
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="https://wa.me/2348064336013"
              target="_blank"
              className="bg-gradient-to-r from-gold to-accent-dark text-white px-6 py-2.5 rounded-lg font-bold hover:opacity-90 transition-all duration-300 hover:scale-105 text-sm shadow-lg shadow-gold/25"
            >
              Order Now 💬
            </a>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-secondary border-t border-border"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block text-gray hover:text-gold font-medium py-2 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://wa.me/2348064336013"
                target="_blank"
                onClick={() => setIsOpen(false)}
                className="block bg-gradient-to-r from-gold to-accent-dark text-white text-center px-6 py-3 rounded-lg font-bold mt-4"
              >
                Order Now 💬
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}