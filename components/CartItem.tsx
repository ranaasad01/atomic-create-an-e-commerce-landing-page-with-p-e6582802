"use client";

import { Minus, Plus, Trash2 } from 'lucide-react';
import { CartItem as CartItemType } from "@/lib/types";
import { useCart } from "@/context/CartContext";

export default function CartItemRow({ item }: { item: CartItemType }) {
  const { updateQuantity, removeItem } = useCart();

  return (
    <div className="flex gap-4 py-5 border-b border-gray-100 last:border-0">
      <div className="w-20 h-20 rounded-xl overflow-hidden bg-gray-100 flex-shrink-0">
        <img
          src={item.product.image}
          alt={item.product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-2">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wide mb-0.5">
              {item.product.category}
            </p>
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
              {item.product.name}
            </h3>
          </div>
          <button
            onClick={() => removeItem(item.product.id)}
            className="text-gray-300 hover:text-red-500 transition-colors flex-shrink-0"
            aria-label="Remove item"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-2 bg-gray-100 rounded-full px-1 py-1">
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white transition-colors"
            >
              <Minus className="w-3 h-3 text-gray-600" />
            </button>
            <span className="text-sm font-semibold text-gray-800 w-6 text-center">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
              className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white transition-colors"
            >
              <Plus className="w-3 h-3 text-gray-600" />
            </button>
          </div>

          <div className="text-right">
            <p className="font-bold text-gray-900">
              ${(item.product.price * item.quantity).toFixed(2)}
            </p>
            {item.quantity > 1 && (
              <p className="text-xs text-gray-400">
                ${item.product.price.toFixed(2)} each
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
