import { Crown, MapPin, Phone, Mail, Clock } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-border py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gold to-rose rounded-xl flex items-center justify-center">
                <Crown className="w-5 h-5 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-extrabold text-white leading-tight">
                  Emmanuela
                </span>
                <span className="text-[10px] text-gold font-semibold tracking-[0.15em] uppercase -mt-0.5">
                  Hair Empire
                </span>
              </div>
            </div>
            <p className="text-gray text-sm leading-relaxed mb-6">
              Premium hair accessories, extensions, wigs, and professional
              hair services. Your one-stop hair empire in Nnewi, Nigeria. 👑
            </p>
            <div className="flex gap-3">
              {["📘", "📸", "🐦", "🎵"].map((social, i) => (
                <button
                  key={i}
                  className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-gray hover:text-gold hover:bg-gold/10 transition-all duration-300 border border-border"
                >
                  {social}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: "Home", href: "/" },
                { name: "Products", href: "/products" },
                { name: "Services", href: "/services" },
                { name: "About Us", href: "/about" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-gray hover:text-gold text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">Products</h4>
            <ul className="space-y-3">
              {["Hair Extensions", "Luxury Wigs", "Hair Bundles", "Closures & Frontals", "Hair Care"].map(
                (item) => (
                  <li key={item}>
                    <span className="text-gray text-sm">{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span className="text-gray text-sm">
                  Nnewi, Anambra State, Nigeria
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <a href="tel:08064336013" className="text-gray hover:text-gold text-sm transition-colors">
                  0806 433 6013
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <span className="text-gray text-sm">
                  info@emmanuelahair.com
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-gold shrink-0" />
                <span className="text-gray text-sm">
                  Mon - Sat: 8AM - 7PM
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-dark text-sm">
            © 2026 Emmanuela Hair Empire. All rights reserved.
          </p>
          <p className="text-gray-dark text-sm">
            Made with ❤️ in Nnewi, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}