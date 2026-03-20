"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Chidinma O.",
    location: "Lagos, Nigeria",
    content:
      "The Brazilian Body Wave I ordered is absolutely stunning! The quality is top-notch and it blends perfectly with my natural hair. Emmanuela Hair Empire is now my go-to!",
    product: "Brazilian Body Wave",
    avatar: "CO",
    color: "bg-rose",
  },
  {
    name: "Adaeze N.",
    location: "Nnewi, Anambra",
    content:
      "I got my custom wig made here and I still can&apos;t believe how natural it looks. The installation was perfect too. My friends keep asking where I got it done!",
    product: "Custom HD Lace Wig",
    avatar: "AN",
    color: "bg-gold",
  },
  {
    name: "Blessing E.",
    location: "Abuja, Nigeria",
    content:
      "Ordered bone straight hair for my wedding and it was delivered in 2 days! The hair is so smooth and silky. Best hair vendor in Nigeria, hands down. 💕",
    product: "Bone Straight Hair",
    avatar: "BE",
    color: "bg-purple",
  },
];

export default function Testimonials() {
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
            Happy Queens
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-4 mb-4">
            What Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose to-gold">
              Customers Say
            </span>
          </h2>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            Real reviews from real queens who trust Emmanuela Hair Empire
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="bg-card rounded-2xl p-8 border border-border h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                  ))}
                </div>
                <p className="text-gray leading-relaxed mb-6 flex-grow text-sm">
                  &quot;{t.content}&quot;
                </p>
                <div className="bg-gold/10 border border-gold/20 rounded-lg px-3 py-1.5 mb-5 inline-block self-start">
                  <span className="text-gold text-xs font-bold">
                    🛍️ Purchased: {t.product}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className={`w-11 h-11 ${t.color} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{t.name}</p>
                    <p className="text-gray text-xs">{t.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}