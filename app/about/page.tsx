"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock, Heart, Award, Users, Star, Shield, Truck } from "lucide-react";

const values = [
  { icon: Heart, title: "Love & Care", description: "We treat every customer like family and put love into everything we do." },
  { icon: Award, title: "Premium Quality", description: "Only the finest quality products make it into our collection." },
  { icon: Users, title: "Customer First", description: "Your satisfaction is our priority. We go above and beyond for every queen." },
  { icon: Shield, title: "Trust & Integrity", description: "Honest pricing, genuine products, and transparent business practices." },
];

const milestones = [
  { year: "2019", title: "The Beginning", description: "Emmanuela Hair Empire was born from a passion for making women feel beautiful." },
  { year: "2020", title: "Growing Strong", description: "Expanded our product range and served over 500 happy customers." },
  { year: "2022", title: "Going Nationwide", description: "Started nationwide delivery, reaching queens across all 36 states." },
  { year: "2024", title: "The Empire Today", description: "2,000+ happy customers, 500+ products, and counting. The empire grows!" },
];

export default function AboutPage() {
  return (
    <main className="pt-24 sm:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-bold uppercase tracking-widest">
            Our Story
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mt-4 mb-4">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-rose">
              Emmanuela Hair Empire
            </span>
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            Built with passion, powered by love — the story of how one woman&apos;s
            dream became an empire for queens.
          </p>
        </motion.div>

        {/* Founder Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-20"
        >
          <div className="bg-card rounded-3xl border border-border overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              <div className="bg-gradient-to-br from-gold/10 to-rose/10 flex items-center justify-center p-10 sm:p-16">
                <div className="text-center">
                  <div className="text-8xl sm:text-9xl mb-4">👑</div>
                  <h3 className="text-2xl font-extrabold text-white">Emmanuela</h3>
                  <p className="text-gold font-semibold">Founder & CEO</p>
                </div>
              </div>
              <div className="p-8 sm:p-12 flex flex-col justify-center">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-6">
                  Every Woman Deserves To Feel Like{" "}
                  <span className="text-gold">Royalty</span>
                </h2>
                <p className="text-gray leading-relaxed mb-4">
                  Emmanuela Hair Empire started in 2019 with a simple belief: every
                  woman deserves access to premium, high-quality hair products without
                  breaking the bank.
                </p>
                <p className="text-gray leading-relaxed mb-4">
                  What began as a small hair accessories business in Nnewi, Anambra
                  State, has grown into a trusted hair empire serving over 2,000
                  happy customers across Nigeria.
                </p>
                <p className="text-gray leading-relaxed">
                  Today, we offer the finest collection of hair extensions, luxury wigs,
                  braiding hair, and professional hair services — all delivered with the
                  love and care that has become our signature.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Our Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <span className="text-rose text-sm font-bold uppercase tracking-widest">
              What We Stand For
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose to-gold">Values</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-card rounded-2xl p-8 border border-border text-center h-full hover:border-gold/30 transition-all duration-300">
                  <value.icon className="w-8 h-8 text-gold mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                  <p className="text-gray text-sm">{value.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Timeline / Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-bold uppercase tracking-widest">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-rose">Empire</span> Timeline
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="bg-card rounded-2xl p-6 border border-border h-full">
                  <div className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gold to-rose mb-3">
                    {milestone.year}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{milestone.title}</h3>
                  <p className="text-gray text-sm">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Why Choose Us */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="bg-gradient-to-r from-gold/10 to-rose/10 rounded-3xl p-8 sm:p-12 border border-gold/20">
            <div className="text-center mb-10">
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Why <span className="text-gold">2,000+</span> Queens Choose Us
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: Star, text: "4.9/5 Average Customer Rating" },
                { icon: Shield, text: "100% Quality Guaranteed Products" },
                { icon: Truck, text: "Fast Nationwide Delivery" },
                { icon: Phone, text: "24/7 WhatsApp Customer Support" },
                { icon: Heart, text: "Pay On Delivery Available" },
                { icon: Award, text: "5+ Years of Trusted Service" },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <item.icon className="w-5 h-5 text-gold shrink-0" />
                  <span className="text-white font-medium text-sm">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Contact / Location */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className="text-center mb-12">
            <span className="text-gold text-sm font-bold uppercase tracking-widest">
              Visit Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4">
              Find <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-rose">Us</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Contact Info */}
            <div className="bg-card rounded-2xl p-8 border border-border">
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Our Address</p>
                    <p className="text-gray text-sm">Nnewi, Anambra State, Nigeria</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Phone / WhatsApp</p>
                    <a href="tel:08064336013" className="text-gold text-sm hover:text-gold-dark transition-colors">
                      0806 433 6013
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Email</p>
                    <p className="text-gray text-sm">info@emmanuelahair.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-gold/10 rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5 text-gold" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Working Hours</p>
                    <p className="text-gray text-sm">Monday - Saturday: 8AM - 7PM</p>
                    <p className="text-gray text-sm">Sunday: 10AM - 4PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map / CTA */}
            <div className="bg-card rounded-2xl border border-border overflow-hidden flex flex-col">
              <div className="bg-gradient-to-br from-gold/10 to-rose/10 flex-grow flex items-center justify-center p-10">
                <div className="text-center">
                  <div className="text-6xl mb-4">📍</div>
                  <h3 className="text-xl font-bold text-white mb-2">Nnewi, Anambra State</h3>
                  <p className="text-gray text-sm mb-6">Nigeria</p>
                  <a
                    href="https://wa.me/2348064336013?text=Hello!%20I%20want%20to%20visit%20your%20shop.%20What%20is%20the%20exact%20address?"
                    target="_blank"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-gold to-accent-dark text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all hover:scale-105 text-sm shadow-lg shadow-gold/25"
                  >
                    💬 Get Directions on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}