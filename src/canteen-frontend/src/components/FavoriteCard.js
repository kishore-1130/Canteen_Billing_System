import React from 'react';
import { ShoppingCart, Heart } from 'lucide-react';

const FavoriteCard = ({ item, onAdd, isFavorite, onToggleFavorite }) => {
    // Mock kcal data for visual design match
    const kcal = Math.floor(Math.random() * (800 - 250 + 1)) + 250;

    return (
        <div className="bg-white rounded-[24px] shadow-[0_4px_12px_rgba(0,0,0,0.03)] border border-gray-100 overflow-hidden hover:shadow-xl hover:scale-[1.02] transition-all duration-300 group flex flex-col h-[340px]">
            {/* Large Image Header */}
            <div className="relative h-44 w-full bg-slate-100 flex-shrink-0">
                <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs font-bold bg-gradient-to-tr from-gray-200 to-gray-100">
                    Food Image
                </div>

                {/* Active Heart Icon */}
                <button
                    onClick={(e) => { e.stopPropagation(); onToggleFavorite(item); }}
                    className={`absolute top-4 right-4 w-8 h-8 bg-white/95 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm transition hover:scale-110 z-10 ${isFavorite ? 'text-[#ff3b3b]' : 'text-gray-300 hover:text-[#ff3b3b]'}`}
                >
                    <Heart size={16} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>
            </div>

            {/* Content Section */}
            <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-black text-[#1e293b] mb-1.5 line-clamp-1">{item.name}</h3>

                {/* Price and Kcal row */}
                <div className="flex justify-between items-center mb-5">
                    <span className="text-xl font-black text-[#ff8a00]">₹{item.price}</span>
                    <span className="text-xs font-medium text-gray-400">{kcal} kcal</span>
                </div>

                {/* Full width Add to Cart Button */}
                <div className="mt-auto">
                    <button
                        onClick={() => onAdd(item)}
                        className="w-full py-3 bg-[#f2631c] text-white rounded-xl font-bold shadow-md shadow-orange-200/50 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2"
                    >
                        <ShoppingCart size={16} />
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default FavoriteCard;
