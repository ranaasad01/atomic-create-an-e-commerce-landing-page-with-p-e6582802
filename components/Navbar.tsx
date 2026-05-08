"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingCart, Search, Menu, X, Sparkles } from 'lucide-react';
import { useCart } from "@/context/CartContext";

interface NavbarProps {
  onSearch?: (query: string) => void;
  searchValue?: string;
}

export default function Navbar({ onSearch, searchValue = "" }: NavbarProps) {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchValue);

  const handleSearch = (val: string) => {
    setLocalSearch(val);
    onSearch?.(val);
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1a1a2e] shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 flex-shrink-0">
            <Sparkles className="w-6 h-6 text-[#e94560]" />
            <span className="text-white font-bold text-xl tracking-tight">
              Ali's<span className="text-[#e94560]"> Shop</span>
            </span>
          </Link>

          {/* Desktop Search */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={localSearch}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full bg-white/10 text-white placeholder-gray-400 pl-10 pr-4 py-2 rounded-full text-sm border border-white/10 focus:outline-none focus:border-[#e94560] focus:bg-white/15 transition-all"
              />
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              Shop
            </Link>
            <Link href="/" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              Deals
            </Link>
            <Link href="/" className="text-gray-300 hover:text-white text-sm font-medium transition-colors">
              About
            </Link>
            <Link href="/cart" className="relative p-2 text-gray-300 hover:text-white transition-colors">
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#e94560] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </Link>
          </nav>

          {/* Mobile: cart + hamburger */}
          <div className="flex md:hidden items-center gap-3">
            <Link href="/cart" className="relative p-2 text-gray-300 hover:text-white">
              <ShoppingCart className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#e94560] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 text-gray-300 hover:text-white"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden pb-4 border-t border-white/10 pt-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={localSearch}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full bg-white/10 text-white placeholder-gray-400 pl-10 pr-4 py-2 rounded-full text-sm border border-white/10 focus:outline-none focus:border-[#e94560] transition-all"
              />
            </div>
            <div className="flex flex-col gap-2">
              {["Shop", "Deals", "About"].map((item) => (
                <Link
                  key={item}
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className="text-gray-300 hover:text-white py-2 text-sm font-medium transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}