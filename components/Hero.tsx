"use client";

import { motion } from "framer-motion";
import { ArrowRight, Star, MapPin, Sparkles } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-secondary to-dark" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-rose/8 rounded-full blur-[150px]" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-gold/8 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 right-1/3 w-[300px] h-[300px] bg-purple/5 rounded-full blur-[100px]" />

      {/* Decorative elements */}
      <div className="absolute top-32 left-10 text-5xl sm:text-7xl opacity-20 animate-float">✨</div>
      <div className="absolute top-48 right-16 text-4xl sm:text-6xl opacity-20 animate-float-delayed">💎</div>
      <div className="absolute bottom-32 left-20 text-4xl sm:text-6xl opacity-15 animate-float">👑</div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/20 rounded-full px-5 py-2 mb-8">
              <MapPin className="w-4 h-4 text-gold" />
              <span className="text-gold text-sm font-semibold">
                Nnewi, Anambra State • Nigeria&apos;s Premium Hair Destination
              </span>
            </div>

            {/* Crown Icon */}
            <div className="text-6xl sm:text-7xl mb-6">👑</div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6">
              Your Crown,{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold via-accent-light to-rose">
                Your Glory
              </span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-gray max-w-3xl mx-auto mb-4 leading-relaxed">
              Discover premium hair extensions, luxury wigs, braids, and accessories
              that make you feel like royalty. Quality hair products delivered with
              love from Emmanuela Hair Empire.
            </p>

            {/* Social proof */}
            <div className="flex items-center justify-center gap-1 mb-10">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 text-gold fill-gold" />
              ))}
              <span className="text-gold text-sm font-semibold ml-2">
                Trusted by 2,000+ Happy Queens
              </span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-6"
          >
            <Link
              href="/products"
              className="bg-gradient-to-r from-gold to-accent-dark text-white px-8 py-4 rounded-xl text-lg font-bold hover:opacity-90 transition-all duration-300 hover:scale-105 flex items-center gap-2 shadow-xl shadow-gold/30 animate-glow"
            >
              <Sparkles className="w-5 h-5" />
              Shop Our Collection
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a
              href="https://wa.me/2348064336013?text=Hello!%20I%20want%20to%20order%20hair%20products."
              target="_blank"
              className="bg-white/5 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/10 transition-all duration-300 border border-white/10 flex items-center gap-2"
            >
              💬 Chat on WhatsApp
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-gray-dark text-sm mb-16"
          >
            Free delivery in Nnewi • Nationwide shipping available • Pay on delivery
          </motion.p>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto"
          >
            {[
              { value: "2,000+", label: "Happy Customers", emoji: "👸" },
              { value: "500+", label: "Products Available", emoji: "💇‍♀️" },
              { value: "5★", label: "Customer Rating", emoji: "⭐" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl mb-1">{stat.emoji}</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-gold">
                  {stat.value}
                </div>
                <div className="text-gray-dark text-xs sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}