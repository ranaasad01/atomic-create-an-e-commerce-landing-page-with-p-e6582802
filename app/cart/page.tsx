"use client";

import Link from "next/link";
import { ShoppingCart, ArrowLeft } from 'lucide-react';
import { useCart } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import CartItemRow from "@/components/CartItem";
import OrderSummary from "@/components/OrderSummary";
import Footer from "@/components/Footer";

export default function CartPage() {
  const { state } = useCart();
  const isEmpty = state.items.length === 0;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-gray-500 hover:text-gray-800 transition-colors text-sm font-medium"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Shop
          </Link>
          <div className="h-4 w-px bg-gray-300" />
          <h1 className="text-2xl font-extrabold text-gray-900 flex items-center gap-2">
            <ShoppingCart className="w-6 h-6 text-red-500" />
            Shopping Cart
            {!isEmpty && (
              <span className="text-base font-normal text-gray-400">
                ({state.items.length} item{state.items.length !== 1 ? "s" : ""})
              </span>
            )}
          </h1>
        </div>

        {isEmpty ? (
          <div className="text-center py-24">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-gray-100 rounded-full mb-6">
              <ShoppingCart className="w-12 h-12 text-gray-300" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">
              Looks like you haven&apos;t added anything yet. Explore our products and find something you love!
            </p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold px-8 py-3.5 rounded-full transition-all duration-200 hover:shadow-lg"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-base font-bold text-gray-900 mb-2">
                  Cart Items ({state.items.length})
                </h2>
                <div>
                  {state.items.map((item) => (
                    <CartItemRow key={item.product.id} item={item} />
                  ))}
                </div>
              </div>

              {/* Promo note */}
              <div className="mt-4 bg-blue-50 border border-blue-100 rounded-xl p-4 text-sm text-blue-700 flex items-start gap-3">
                <span className="text-lg">🎁</span>
                <div>
                  <strong>You&apos;re saving!</strong> Sale items in your cart are already discounted.
                  Use code <strong>NOVA10</strong> at checkout for an extra 10% off.
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div>
              <OrderSummary />
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
