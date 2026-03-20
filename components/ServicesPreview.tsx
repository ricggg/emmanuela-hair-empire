"use client";

import { motion } from "framer-motion";
import { Scissors, Palette, Crown, Sparkles, Heart, Gift } from "lucide-react";
import Link from "next/link";

const services = [
  {
    icon: Crown,
    title: "Wig Installation",
    description: "Professional wig installation and styling that looks natural and lasts for weeks.",
    price: "From ₦15,000",
    emoji: "👑",
    color: "bg-gold/10",
    iconColor: "text-gold",
  },
  {
    icon: Scissors,
    title: "Hair Braiding",
    description: "Beautiful braiding styles from cornrows to goddess locs, done by expert stylists.",
    price: "From ₦8,000",
    emoji: "✂️",
    color: "bg-rose/10",
    iconColor: "text-rose",
  },
  {
    icon: Palette,
    title: "Hair Coloring",
    description: "Premium hair coloring services — from highlights to full color transformations.",
    price: "From ₦12,000",
    emoji: "🎨",
    color: "bg-purple/10",
    iconColor: "text-purple",
  },
  {
    icon: Sparkles,
    title: "Custom Wig Making",
    description: "Bespoke wigs made to your exact measurements, style preferences, and hair type.",
    price: "From ₦50,000",
    emoji: "✨",
    color: "bg-gold/10",
    iconColor: "text-gold",
  },
  {
    icon: Heart,
    title: "Hair Treatment",
    description: "Deep conditioning, protein treatments, and hair repair for damaged hair.",
    price: "From ₦10,000",
    emoji: "💆‍♀️",
    color: "bg-rose/10",
    iconColor: "text-rose",
  },
  {
    icon: Gift,
    title: "Bridal Hair Package",
    description: "Complete bridal hair package — wig, styling, and touch-ups for your special day.",
    price: "From ₦80,000",
    emoji: "💍",
    color: "bg-purple/10",
    iconColor: "text-purple-light",
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-20 sm:py-28 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-rose text-sm font-bold uppercase tracking-widest">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-4 mb-4">
            Professional Hair{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose to-gold">
              Services
            </span>
          </h2>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            Expert hair services to make you look and feel like the queen you are
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-card rounded-2xl p-8 border border-border hover:border-gold/30 transition-all duration-500 hover:-translate-y-1 h-full">
                <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="text-2xl">{service.emoji}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-gray text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <p className="text-gold font-bold text-sm">{service.price}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 bg-white/5 text-white px-8 py-4 rounded-xl font-bold hover:bg-white/10 transition-all duration-300 border border-white/10"
          >
            View All Services →
          </Link>
        </motion.div>
      </div>
    </section>
  );
}