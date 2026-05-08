import Link from "next/link";
import { ArrowRight, Star } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section className="relative bg-[#1a1a2e] overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-red-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 bg-red-500/15 border border-red-500/30 rounded-full px-4 py-1.5">
              <Star className="w-3.5 h-3.5 text-red-400 fill-red-400" />
              <span className="text-red-400 text-xs font-semibold uppercase tracking-wider">
                Summer Sale — Up to 40% Off
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Discover{" "}
              <span className="text-red-400">Premium</span>{" "}
              Products You&apos;ll Love
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed max-w-md">
              Shop the latest trends in electronics, fashion, and home essentials.
              Free shipping on orders over $50.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                href="#products"
                className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#products"
                className="inline-flex items-center gap-2 border border-white/20 hover:border-white/40 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 hover:bg-white/5"
              >
                View Deals
              </Link>
            </div>

            <div className="flex gap-8 pt-4">
              {[
                { value: "50K+", label: "Happy Customers" },
                { value: "1200+", label: "Products" },
                { value: "4.9 Stars", label: "Avg Rating" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-gray-500 text-xs mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="rounded-2xl overflow-hidden h-48 bg-white/5">
                  <img
                    src="https://m.media-amazon.com/images/I/61VItRJ7pcL._AC_UF894,1000_QL80_.jpg"
                    alt="Featured headphones"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-36 bg-white/5">
                  <img
                    src="https://m.media-amazon.com/images/I/61VItRJ7pcL._AC_UF894,1000_QL80_.jpg"
                    alt="Featured watch"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="rounded-2xl overflow-hidden h-36 bg-white/5">
                  <img
                    src="http://feature.com/cdn/shop/files/Feature-x-Billionaire-Boys-Club-Las-Vegas-Hoodie---Black-841-0331-BLK---02-01-24---Feature--VR-8.jpg?v=1706904963"
                    alt="Featured hoodie"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-48 bg-white/5">
                  <img
                    src="http://feature.com/cdn/shop/files/Feature-x-Billionaire-Boys-Club-Las-Vegas-Hoodie---Black-841-0331-BLK---02-01-24---Feature--VR-8.jpg?v=1706904963"
                    alt="Featured coffee set"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                <Star className="w-5 h-5 text-red-500 fill-red-500" />
              </div>
              <div>
                <div className="text-xs text-gray-500">Customer Rating</div>
                <div className="font-bold text-gray-900 text-sm">4.9 / 5.0</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-red-500 py-3">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center gap-x-8 gap-y-1 text-white text-sm font-medium">
          <span>Free Shipping on Orders $50+</span>
          <span>30-Day Easy Returns</span>
          <span>Secure Checkout</span>
          <span>50,000+ Happy Customers</span>
        </div>
      </div>
    </section>
  );
}
