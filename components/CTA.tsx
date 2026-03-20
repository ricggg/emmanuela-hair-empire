"use client";

import { motion } from "framer-motion";
import { ArrowRight, Phone, MessageCircle } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 sm:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="relative bg-gradient-to-br from-gold via-accent-dark to-rose rounded-3xl p-10 sm:p-16 text-center overflow-hidden">
            <div className="absolute top-0 left-0 w-80 h-80 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-white/5 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl" />

            <div className="relative z-10">
              <div className="text-5xl sm:text-6xl mb-6">👑</div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
                Ready To Slay?
                <br />
                Order Your Hair Today!
              </h2>
              <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-4">
                Join 2,000+ queens who trust Emmanuela Hair Empire for their
                premium hair needs. Order now on WhatsApp!
              </p>
              <p className="text-white/60 text-sm mb-8">
                📍 Nnewi, Anambra State • Free delivery within Nnewi • Nationwide shipping
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
                <a
                  href="https://wa.me/2348064336013?text=Hello!%20I%20want%20to%20order%20hair%20products%20from%20Emmanuela%20Hair%20Empire."
                  target="_blank"
                  className="bg-white text-primary px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/90 transition-all duration-300 hover:scale-105 flex items-center justify-center gap-2 shadow-xl"
                >
                  <MessageCircle className="w-5 h-5" />
                  Order on WhatsApp
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="tel:08064336013"
                  className="bg-white/10 text-white px-8 py-4 rounded-xl text-lg font-bold hover:bg-white/20 transition-all duration-300 border border-white/20 flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  Call: 0806 433 6013
                </a>
              </div>

              <p className="text-white/60 text-sm">
                💳 Pay on delivery • 🚚 Fast shipping • ✅ Quality guaranteed
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}