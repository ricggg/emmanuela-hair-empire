"use client";

import { motion } from "framer-motion";
import { ShoppingBag, Star, ArrowRight } from "lucide-react";
import Link from "next/link";

const products = [
  {
    name: "Brazilian Body Wave",
    category: "Hair Extensions",
    price: "₦45,000",
    oldPrice: "₦55,000",
    rating: 5,
    reviews: 128,
    emoji: "💇‍♀️",
    badge: "Best Seller",
    badgeColor: "bg-rose",
  },
  {
    name: "HD Lace Frontal Wig",
    category: "Luxury Wigs",
    price: "₦85,000",
    oldPrice: "₦120,000",
    rating: 5,
    reviews: 96,
    emoji: "👸",
    badge: "Premium",
    badgeColor: "bg-gold",
  },
  {
    name: "Bone Straight Hair",
    category: "Hair Extensions",
    price: "₦55,000",
    oldPrice: "₦70,000",
    rating: 5,
    reviews: 234,
    emoji: "✨",
    badge: "Hot 🔥",
    badgeColor: "bg-rose",
  },
  {
    name: "Deep Wave Bundle",
    category: "Hair Bundles",
    price: "₦35,000",
    oldPrice: "₦45,000",
    rating: 4,
    reviews: 67,
    emoji: "🌊",
    badge: "New Arrival",
    badgeColor: "bg-purple",
  },
  {
    name: "Closure Wig Custom",
    category: "Custom Wigs",
    price: "₦65,000",
    oldPrice: "₦80,000",
    rating: 5,
    reviews: 189,
    emoji: "👑",
    badge: "Popular",
    badgeColor: "bg-gold",
  },
  {
    name: "Kinky Curly Bundle",
    category: "Natural Hair",
    price: "₦40,000",
    oldPrice: "₦50,000",
    rating: 5,
    reviews: 145,
    emoji: "💫",
    badge: "Trending",
    badgeColor: "bg-rose",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-20 sm:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm font-bold uppercase tracking-widest">
            Our Collection
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mt-4 mb-4">
            Featured{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-rose">
              Products
            </span>
          </h2>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            Handpicked premium hair products loved by thousands of queens across Nigeria
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="bg-card rounded-2xl border border-border hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden h-full flex flex-col">
                {/* Product Image Placeholder */}
                <div className="relative h-48 sm:h-56 bg-gradient-to-br from-secondary to-primary flex items-center justify-center overflow-hidden">
                  <span className="text-6xl sm:text-7xl group-hover:scale-110 transition-transform duration-500">
                    {product.emoji}
                  </span>
                  {/* Badge */}
                  <div
                    className={`absolute top-4 left-4 ${product.badgeColor} text-white text-xs font-bold px-3 py-1 rounded-full`}
                  >
                    {product.badge}
                  </div>
                  {/* Quick Order */}
                  <a
                    href={`https://wa.me/2348064336013?text=Hello!%20I%20want%20to%20order%20${encodeURIComponent(product.name)}`}
                    target="_blank"
                    className="absolute bottom-4 right-4 w-10 h-10 bg-gold rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gold-dark"
                  >
                    <ShoppingBag className="w-5 h-5 text-white" />
                  </a>
                </div>

                {/* Product Info */}
                <div className="p-6 flex-grow flex flex-col">
                  <span className="text-gold text-xs font-semibold uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1 mb-2">
                    {product.name}
                  </h3>

                  {/* Rating */}
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3.5 h-3.5 ${
                          i < product.rating
                            ? "text-gold fill-gold"
                            : "text-border-light"
                        }`}
                      />
                    ))}
                    <span className="text-gray-dark text-xs ml-1">
                      ({product.reviews})
                    </span>
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-3 mt-auto">
                    <span className="text-xl font-extrabold text-gold">
                      {product.price}
                    </span>
                    <span className="text-gray-dark text-sm line-through">
                      {product.oldPrice}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold to-accent-dark text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-all duration-300 hover:scale-105 shadow-lg shadow-gold/25"
          >
            View All Products
            <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}