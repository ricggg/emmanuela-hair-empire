"use client";

import { motion } from "framer-motion";
import { Star, ShoppingBag, Filter } from "lucide-react";
import { useState } from "react";

const allProducts = [
  { name: "Brazilian Body Wave 18\"", category: "Extensions", price: "₦45,000", oldPrice: "₦55,000", rating: 5, reviews: 128, emoji: "💇‍♀️", badge: "Best Seller", badgeColor: "bg-rose" },
  { name: "HD Lace Frontal Wig 22\"", category: "Wigs", price: "₦85,000", oldPrice: "₦120,000", rating: 5, reviews: 96, emoji: "👸", badge: "Premium", badgeColor: "bg-gold" },
  { name: "Bone Straight Hair 20\"", category: "Extensions", price: "₦55,000", oldPrice: "₦70,000", rating: 5, reviews: 234, emoji: "✨", badge: "Hot 🔥", badgeColor: "bg-rose" },
  { name: "Deep Wave Bundle 16\"", category: "Bundles", price: "₦35,000", oldPrice: "₦45,000", rating: 4, reviews: 67, emoji: "🌊", badge: "New", badgeColor: "bg-purple" },
  { name: "Closure Wig Custom", category: "Wigs", price: "₦65,000", oldPrice: "₦80,000", rating: 5, reviews: 189, emoji: "👑", badge: "Popular", badgeColor: "bg-gold" },
  { name: "Kinky Curly Bundle 14\"", category: "Bundles", price: "₦40,000", oldPrice: "₦50,000", rating: 5, reviews: 145, emoji: "💫", badge: "Trending", badgeColor: "bg-rose" },
  { name: "Water Wave Hair 22\"", category: "Extensions", price: "₦48,000", oldPrice: "₦60,000", rating: 5, reviews: 87, emoji: "🌊", badge: "New", badgeColor: "bg-purple" },
  { name: "Pixie Cut Wig", category: "Wigs", price: "₦35,000", oldPrice: "₦45,000", rating: 4, reviews: 56, emoji: "💎", badge: "Trendy", badgeColor: "bg-rose" },
  { name: "Loose Wave Bundle 18\"", category: "Bundles", price: "₦38,000", oldPrice: "₦48,000", rating: 5, reviews: 112, emoji: "✨", badge: "Sale", badgeColor: "bg-gold" },
  { name: "5x5 HD Lace Closure", category: "Closures", price: "₦25,000", oldPrice: "₦35,000", rating: 5, reviews: 203, emoji: "🎀", badge: "Essential", badgeColor: "bg-purple" },
  { name: "13x4 Lace Frontal", category: "Closures", price: "₦30,000", oldPrice: "₦40,000", rating: 5, reviews: 178, emoji: "💫", badge: "Must Have", badgeColor: "bg-gold" },
  { name: "Satin Hair Bonnet", category: "Accessories", price: "₦3,500", oldPrice: "₦5,000", rating: 5, reviews: 312, emoji: "🎁", badge: "Gift Idea", badgeColor: "bg-rose" },
];

const categories = ["All", "Extensions", "Wigs", "Bundles", "Closures", "Accessories"];

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? allProducts
    : allProducts.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-24 sm:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-gold text-sm font-bold uppercase tracking-widest">
            Our Collection
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mt-4 mb-4">
            Premium Hair{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-rose">
              Products
            </span>
          </h1>
          <p className="text-gray text-lg max-w-2xl mx-auto">
            Browse our collection of premium quality hair products. Every product is
            handpicked for quality and style.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <Filter className="w-5 h-5 text-gray self-center mr-2" />
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-gradient-to-r from-gold to-accent-dark text-white shadow-lg shadow-gold/25"
                  : "bg-card text-gray border border-border hover:border-gold/30 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((product, index) => (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group"
            >
              <div className="bg-card rounded-2xl border border-border hover:border-gold/30 transition-all duration-500 hover:-translate-y-2 overflow-hidden h-full flex flex-col">
                <div className="relative h-44 bg-gradient-to-br from-secondary to-primary flex items-center justify-center">
                  <span className="text-5xl group-hover:scale-110 transition-transform duration-500">
                    {product.emoji}
                  </span>
                  <div className={`absolute top-3 left-3 ${product.badgeColor} text-white text-[10px] font-bold px-2.5 py-1 rounded-full`}>
                    {product.badge}
                  </div>
                  <a
                    href={`https://wa.me/2348064336013?text=Hello!%20I%20want%20to%20order%20${encodeURIComponent(product.name)}`}
                    target="_blank"
                    className="absolute bottom-3 right-3 w-9 h-9 bg-gold rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <ShoppingBag className="w-4 h-4 text-white" />
                  </a>
                </div>

                <div className="p-5 flex-grow flex flex-col">
                  <span className="text-gold text-[10px] font-semibold uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="text-sm font-bold text-white mt-1 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < product.rating ? "text-gold fill-gold" : "text-border-light"}`} />
                    ))}
                    <span className="text-gray-dark text-[10px] ml-1">({product.reviews})</span>
                  </div>
                  <div className="flex items-center gap-2 mt-auto">
                    <span className="text-lg font-extrabold text-gold">{product.price}</span>
                    <span className="text-gray-dark text-xs line-through">{product.oldPrice}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mt-16 bg-card rounded-2xl p-8 sm:p-12 border border-border"
        >
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Can&apos;t Find What You Need? 🤔
          </h3>
          <p className="text-gray mb-6">
            Chat with us on WhatsApp and we&apos;ll help you find the perfect hair product!
          </p>
          <a
            href="https://wa.me/2348064336013?text=Hello!%20I%20need%20help%20finding%20a%20hair%20product."
            target="_blank"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-gold to-accent-dark text-white px-8 py-4 rounded-xl font-bold hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-gold/25"
          >
            💬 Chat With Us on WhatsApp
          </a>
        </motion.div>
      </div>
    </main>
  );
}