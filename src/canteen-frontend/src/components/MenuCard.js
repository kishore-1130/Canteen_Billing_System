import React, { useState } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';

const MenuCard = ({ item, onAdd, badge, isFavorite, onToggleFavorite }) => {
  const isOutOfStock = item.inStock === false;

  return (
    <div className={`bg-white rounded-[24px] shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-gray-100 p-3 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group flex flex-col h-[320px] ${isOutOfStock ? 'opacity-60 grayscale-[0.5]' : ''}`}>
      {/* Image Container */}
      <div className="relative h-40 w-full bg-slate-100 rounded-2xl mb-4 overflow-hidden flex-shrink-0">
        <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs font-bold bg-gradient-to-tr from-gray-200 to-gray-100">
          Food Image
        </div>

        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-[2px] z-20 flex flex-col items-center justify-center">
            <span className="bg-red-500 text-white font-black text-xs px-3 py-1.5 rounded-full shadow-lg uppercase tracking-widest mt-2 transform -rotate-12 border-2 border-white">
              OUT OF STOCK
            </span>
          </div>
        )}

        {/* Badge (Popular / Best Seller) */}
        {badge && !isOutOfStock && (
          <span className="absolute top-3 left-3 bg-[#ff8a00] text-white text-[10px] font-black px-2.5 py-1 rounded shadow-sm z-10 tracking-wide uppercase">
            {badge}
          </span>
        )}

        {/* Favorite Icon */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggleFavorite(item); }}
          className={`absolute top-3 right-3 w-8 h-8 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm transition hover:scale-110 z-30 ${isFavorite ? 'text-[#ff3b3b]' : 'text-gray-300 hover:text-[#ff3b3b]'}`}
        >
          <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow px-2">
        <div className="flex justify-between items-start gap-2 mb-1.5 z-10">
          <h3 className={`text-base font-black leading-tight line-clamp-1 ${isOutOfStock ? 'text-gray-500 line-through' : 'text-[#1e293b]'}`}>{item.name}</h3>
          {/* Veg / Non-Veg Indicator */}
          <div className="mt-1 flex-shrink-0">
            <div className={`w-3.5 h-3.5 border flex justify-center items-center ${item.type === 'non-veg' ? 'border-red-600' : 'border-green-600'}`}>
              <span className={`inline-block w-1.5 h-1.5 rounded-full ${item.type === 'non-veg' ? 'bg-[#ff3b3b]' : 'bg-[#10b981]'}`}></span>
            </div>
          </div>
        </div>

        <p className="text-[#64748b] text-[11px] font-medium mb-3 leading-relaxed line-clamp-2">
          Prepared fresh daily at the campus canteen with high quality ingredients and traditional spices.
        </p>

        {/* Footer: Price and Add Button */}
        <div className="mt-auto flex justify-between items-center mb-1">
          <span className={`text-lg font-black ${isOutOfStock ? 'text-gray-400' : 'text-[#ff8a00]'}`}>
            ₹{item.price}
          </span>

          <button
            onClick={() => !isOutOfStock && onAdd(item)}
            disabled={isOutOfStock}
            className={`w-9 h-9 text-white rounded-full font-bold transition-all flex items-center justify-center z-10 ${isOutOfStock
                ? 'bg-gray-300 cursor-not-allowed'
                : 'bg-[#ff8a00] shadow-md shadow-orange-200/50 hover:-translate-y-1 hover:scale-110'
              }`}
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default MenuCard;