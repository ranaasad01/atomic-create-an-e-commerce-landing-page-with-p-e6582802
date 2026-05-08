"use client";

import { useState } from "react";
import { Mail, Check } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="bg-[#1a1a2e] py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 bg-red-500/15 rounded-full mb-6">
          <Mail className="w-7 h-7 text-red-400" />
        </div>
        <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
          Get Exclusive Deals in Your Inbox
        </h2>
        <p className="text-gray-400 text-lg mb-8 max-w-xl mx-auto">
          Subscribe to our newsletter and be the first to know about flash sales,
          new arrivals, and members-only discounts.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-3 bg-emerald-500/15 border border-emerald-500/30 rounded-full px-8 py-4 text-emerald-400 font-semibold">
            <Check className="w-5 h-5" />
            You&apos;re subscribed! Check your inbox.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              required
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-5 py-3.5 rounded-full bg-white/10 border border-white/15 text-white placeholder-gray-400 text-sm focus:outline-none focus:border-red-400 focus:bg-white/15 transition-all"
            />
            <button
              type="submit"
              className="px-7 py-3.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-full text-sm transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5 whitespace-nowrap"
            >
              Subscribe Free
            </button>
          </form>
        )}

        <p className="text-gray-600 text-xs mt-4">
          No spam, ever. Unsubscribe at any time.
        </p>
      </div>
    </section>
  );
}
