"use client";

import Link from "next/link";
import { ArrowRight, ShoppingCart } from 'lucide-react';
import { useCart } from "@/context/CartContext";

export default function OrderSummary() {
  const { totalPrice, totalItems, clearCart } = useCart();
  const shipping = totalPrice >= 50 ? 0 : 5.99;
  const tax = totalPrice * 0.08;
  const total = totalPrice + shipping + tax;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
      <h2 className="text-lg font-bold text-gray-900 mb-6">Order Summary</h2>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-gray-600">
          <span>Subtotal ({totalItems} item{totalItems !== 1 ? "s" : ""})</span>
          <span className="font-medium text-gray-900">${totalPrice.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Shipping</span>
          {shipping === 0 ? (
            <span className="text-emerald-600 font-medium">Free</span>
          ) : (
            <span className="font-medium text-gray-900">${shipping.toFixed(2)}</span>
          )}
        </div>
        <div className="flex justify-between text-gray-600">
          <span>Estimated Tax (8%)</span>
          <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
        </div>

        {totalPrice < 50 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700">
            Add ${(50 - totalPrice).toFixed(2)} more for free shipping!
          </div>
        )}

        <div className="border-t border-gray-100 pt-3 flex justify-between font-bold text-base text-gray-900">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>

      <button className="w-full mt-6 flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 hover:shadow-lg">
        Proceed to Checkout
        <ArrowRight className="w-4 h-4" />
      </button>

      <Link
        href="/"
        className="w-full mt-3 flex items-center justify-center gap-2 border border-gray-200 hover:border-gray-300 text-gray-600 hover:text-gray-800 font-medium py-3 rounded-xl transition-all duration-200 text-sm"
      >
        <ShoppingCart className="w-4 h-4" />
        Continue Shopping
      </Link>

      <button
        onClick={clearCart}
        className="w-full mt-2 text-xs text-gray-400 hover:text-red-500 transition-colors py-2"
      >
        Clear Cart
      </button>
    </div>
  );
}
