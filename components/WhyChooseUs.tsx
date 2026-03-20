"use client";

import { motion } from "framer-motion";
import { Check, Shield, Truck, Clock, Award, HeadphonesIcon } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "100% Premium Quality",
    description: "We source only the finest quality human hair and accessories from trusted suppliers worldwide.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "Fast delivery across Nigeria. Free delivery within Nnewi, Anambra State.",
  },
  {
    icon: Shield,
    title: "Quality Guarantee",
    description: "Every product comes with our quality guarantee. Not satisfied? We'll make it right.",
  },
  {
    icon: Clock,
    title: "Same Day Processing",
    description: "Orders placed before 2PM are processed the same day for quick delivery.",
  },
  {
    icon: HeadphonesIcon,
    title: "24/7 WhatsApp Support",
    description: "Got questions? Chat with us anytime on WhatsApp. We respond within minutes.",
  },
  {
    icon: Check,
    title: "Pay On Delivery",
    description: "No risk — pay when you receive your order. We accept cash, transfer, and POS.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 sm:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <span className="text-gold text-sm font-bold uppercase tracking-widest">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-4 mb-6">
              The Hair Empire{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-rose">
                Difference
              </span>
            </h2>
            <p className="text-gray text-lg leading-relaxed mb-8">
              At Emmanuela Hair Empire, we don&apos;t just sell hair — we deliver
              confidence. Every product is handpicked, every service is
              delivered with love, and every customer is treated like royalty.
            </p>

            <div className="bg-card rounded-2xl p-6 border border-border">
              <div className="flex items-center gap-4">
                <div className="text-4xl">👑</div>
                <div>
                  <p className="text-white font-bold">Emmanuela</p>
                  <p className="text-gold text-sm">Founder & CEO</p>
                  <p className="text-gray text-sm mt-1">
                    &quot;Every woman deserves to feel beautiful. That&apos;s why I
                    started this empire — to make quality hair accessible to
                    every queen.&quot;
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="grid sm:grid-cols-2 gap-4">
              {reasons.map((reason, index) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-card rounded-xl p-5 border border-border hover:border-gold/20 transition-all duration-300"
                >
                  <reason.icon className="w-6 h-6 text-gold mb-3" />
                  <h4 className="text-white font-bold text-sm mb-1">
                    {reason.title}
                  </h4>
                  <p className="text-gray text-xs leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}