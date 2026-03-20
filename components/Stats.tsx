"use client";

import { motion } from "framer-motion";

const stats = [
  { number: "2,000+", label: "Happy Customers", emoji: "👸" },
  { number: "500+", label: "Products Available", emoji: "💇‍♀️" },
  { number: "50+", label: "Hair Styles", emoji: "✂️" },
  { number: "4.9★", label: "Average Rating", emoji: "⭐" },
];

export default function Stats() {
  return (
    <section className="py-16 sm:py-20 bg-gradient-to-r from-gold/10 via-rose/10 to-gold/10 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-3xl sm:text-4xl mb-2">{stat.emoji}</div>
              <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold to-rose">
                {stat.number}
              </div>
              <div className="text-gray text-sm mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}