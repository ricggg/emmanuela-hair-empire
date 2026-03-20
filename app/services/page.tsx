"use client";

import { motion } from "framer-motion";
import { Crown, Scissors, Palette, Sparkles, Heart, Gift, Clock, CheckCircle } from "lucide-react";

const services = [
  {
    icon: Crown,
    title: "Wig Installation & Styling",
    description: "Professional wig installation using the latest techniques for a natural, undetectable look. Includes customization, cutting, and styling to match your face shape and personal style.",
    price: "From ₦15,000",
    duration: "1-2 hours",
    emoji: "👑",
    includes: ["Wig customization", "Lace cutting & blending", "Baby hair styling", "Secure installation", "Free styling tips"],
  },
  {
    icon: Scissors,
    title: "Hair Braiding & Styling",
    description: "Expert braiding services from classic cornrows to trendy goddess locs, knotless braids, and more. We create beautiful styles that last and protect your natural hair.",
    price: "From ₦8,000",
    duration: "2-4 hours",
    emoji: "✂️",
    includes: ["Cornrows & feedin braids", "Knotless braids", "Goddess locs", "Box braids", "Twist styles"],
  },
  {
    icon: Palette,
    title: "Hair Coloring",
    description: "Premium hair coloring services using salon-quality products. From subtle highlights to bold color transformations, we bring your hair color dreams to life.",
    price: "From ₦12,000",
    duration: "1-3 hours",
    emoji: "🎨",
    includes: ["Full color application", "Highlights & balayage", "Color correction", "Toner treatment", "Aftercare advice"],
  },
  {
    icon: Sparkles,
    title: "Custom Wig Making",
    description: "Bespoke wigs crafted to your exact specifications. Choose your hair type, length, density, color, and cap construction for a truly personalized piece.",
    price: "From ₦50,000",
    duration: "3-7 days",
    emoji: "✨",
    includes: ["Head measurements", "Hair selection", "Custom cap construction", "Ventilation", "Final styling"],
  },
  {
    icon: Heart,
    title: "Hair Treatment & Repair",
    description: "Revive damaged, dry, or brittle hair with our professional treatment services. Deep conditioning, protein treatments, and scalp therapy for healthy, vibrant hair.",
    price: "From ₦10,000",
    duration: "45-90 mins",
    emoji: "💆‍♀️",
    includes: ["Deep conditioning", "Protein treatment", "Scalp massage", "Hot oil treatment", "Damage assessment"],
  },
  {
    icon: Gift,
    title: "Bridal Hair Package",
    description: "Complete bridal hair experience for your special day. Includes consultation, wig/hair selection, trial styling, wedding day installation, and reception touch-up.",
    price: "From ₦80,000",
    duration: "Full day",
    emoji: "💍",
    includes: ["Free consultation", "Hair/wig selection", "Trial styling session", "Wedding day styling", "Reception touch-up"],
  },
];

export default function ServicesPage() {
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
          <span className="text-rose text-sm font-bold uppercase tracking-widest">
            Our Services
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mt-4 mb-4">
            Professional Hair{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose to-gold">
              Services
            </span>
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            Expert hair services delivered with love and precision.
            Book your appointment today via WhatsApp!
          </p>
        </motion.div>

        {/* Services */}
        <div className="space-y-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="bg-card rounded-2xl border border-border hover:border-gold/30 transition-all duration-500 overflow-hidden">
                <div className="grid md:grid-cols-3 gap-0">
                  {/* Left - Service Image */}
                  <div className="bg-gradient-to-br from-secondary to-primary flex items-center justify-center p-8 md:p-12">
                    <div className="text-center">
                      <span className="text-6xl sm:text-7xl block mb-4">{service.emoji}</span>
                      <div className="bg-gold/10 border border-gold/20 rounded-lg px-4 py-2 inline-block">
                        <span className="text-gold font-bold">{service.price}</span>
                      </div>
                    </div>
                  </div>

                  {/* Right - Service Details */}
                  <div className="md:col-span-2 p-6 sm:p-8">
                    <div className="flex items-center gap-3 mb-4">
                      <service.icon className="w-6 h-6 text-gold" />
                      <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-gray leading-relaxed mb-6 text-sm">
                      {service.description}
                    </p>

                    <div className="flex items-center gap-2 mb-6">
                      <Clock className="w-4 h-4 text-gold" />
                      <span className="text-gray text-sm">Duration: {service.duration}</span>
                    </div>

                    {/* What's Included */}
                    <div className="mb-6">
                      <p className="text-white font-semibold text-sm mb-3">What&apos;s Included:</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.includes.map((item) => (
                          <div key={item} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                            <span className="text-gray text-sm">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/2348064336013?text=Hello!%20I%20want%20to%20book%20${encodeURIComponent(service.title)}`}
                      target="_blank"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-gold to-accent-dark text-white px-6 py-3 rounded-xl font-bold hover:opacity-90 transition-all hover:scale-105 text-sm shadow-lg shadow-gold/25"
                    >
                      💬 Book This Service
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16 bg-gradient-to-r from-gold/10 to-rose/10 rounded-2xl p-8 sm:p-12 border border-gold/20"
        >
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Need a Custom Service? 💇‍♀️
          </h3>
          <p className="text-gray mb-6">
            We offer customized hair services tailored to your specific needs. Contact us to discuss!
          </p>
          <a
            href="https://wa.me/2348064336013?text=Hello!%20I%20need%20a%20custom%20hair%20service."
            target="_blank"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold to-accent-dark text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-gold/25"
          >
            💬 Chat With Us
          </a>
        </motion.div>
      </div>
    </main>
  );
}