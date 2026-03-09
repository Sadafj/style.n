import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="mt-16"
      style={{ backgroundColor: "oklch(30.2% 0.056 229.695)" }}
    >
      <div className="container mx-auto px-6 py-12 text-white">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand + About */}
          <div>
            <h2 className="text-2xl font-bold mb-3">Style.in</h2>
            <p className="text-sm mb-4">
              Your one-stop fashion destination. Discover new trends and shop
              exclusive collections with ease.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="p-3 rounded-full bg-white/20 hover:bg-white/40 transition flex items-center justify-center"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/shop" className="hover:text-blue-200 transition">All Products</Link></li>
              <li><Link to="/shop?category=men" className="hover:text-blue-200 transition">Men</Link></li>
              <li><Link to="/shop?category=women" className="hover:text-blue-200 transition">Women</Link></li>
              <li><Link to="/shop?category=accessories" className="hover:text-blue-200 transition">Accessories</Link></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-blue-200 transition">About Us</Link></li>
              <li><Link to="/contact" className="hover:text-blue-200 transition">Contact</Link></li>
              <li><Link to="/faq" className="hover:text-blue-200 transition">FAQ</Link></li>
              <li><Link to="/privacy" className="hover:text-blue-200 transition">Privacy Policy</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Stay Updated</h3>
            <p className="text-sm mb-3">
              Subscribe to our newsletter for the latest trends and offers.
            </p>
            <div className="flex gap-2">
              <Input
                placeholder="Enter your email"
                className="flex-1 bg-white text-white placeholder-gray-400 focus:bg-white/30 transition"
              />
              <Button className="bg-white hover:bg-gray-400 text-cyan-950 transition">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/20 mt-10 pt-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p>© {new Date().getFullYear()} Style.in. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <Link to="/terms" className="hover:text-blue-200 transition">Terms</Link>
            <Link to="/privacy" className="hover:text-blue-200 transition">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
