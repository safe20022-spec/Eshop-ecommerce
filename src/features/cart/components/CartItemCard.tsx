import React from 'react';
import { Plus, Minus, Trash2 } from 'lucide-react';
import { useCart } from '../hooks/useCart';
import type { CartItem } from '../types';

interface CartItemCardProps {
  item: CartItem;
}

export const CartItemCard: React.FC<CartItemCardProps> = ({ item }) => {
  const { updateQuantity, removeItem, isUpdating, isRemoving } = useCart();

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-100 dark:border-gray-800">
      <div className="w-16 h-16 bg-gray-50 dark:bg-gray-800 rounded-xl p-2 flex items-center justify-center flex-shrink-0">
        <img src={item.imgUrl} alt={item.title} className="max-h-full object-contain" />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-bold text-gray-900 dark:text-white truncate">{item.title}</h4>
        <p className="text-sm font-semibold text-red-600 dark:text-red-400 mt-1">
          ${(item.price * item.quantity).toFixed(2)}
        </p>

        <div className="flex items-center gap-2 mt-2">
          <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-lg">
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => updateQuantity(item.id, -1)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer disabled:opacity-50"
              aria-label="تقليل الكمية"
            >
              <Minus size={14} />
            </button>
            <span className="px-3 text-xs font-bold text-gray-900 dark:text-white">
              {item.quantity}
            </span>
            <button
              type="button"
              disabled={isUpdating}
              onClick={() => updateQuantity(item.id, 1)}
              className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-300 transition-colors cursor-pointer disabled:opacity-50"
              aria-label="زيادة الكمية"
            >
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>

      <button
        type="button"
        disabled={isRemoving}
        onClick={() => removeItem(item.id)}
        className="p-2 text-gray-400 hover:text-red-500 transition-colors cursor-pointer disabled:opacity-50"
        aria-label="حذف المنتج"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
};