import React from 'react';
import { Plus } from 'lucide-react';
import FavoriteCard from './FavoriteCard';

const Favorites = ({ items, addToCart, onViewChange, favorites = [], toggleFavorite }) => {
    // Filter all items to only show those whose IDs are in the global favorites array
    const favoriteItems = items.filter(item => favorites.includes(item.itemId));

    return (
        <div className="p-8 max-w-6xl mx-auto w-full pb-24">
            {/* Header Section */}
            <div className="mb-10">
                <h2 className="text-[32px] font-black text-[#0f172a] tracking-tight mb-1">Favorites</h2>
                <p className="text-gray-500 font-medium">Quickly reorder the meals you love the most.</p>
            </div>

            {/* Favorites Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                {/* Render actual favorite items */}
                {favoriteItems.map(item => (
                    <FavoriteCard
                        key={item.itemId}
                        item={item}
                        onAdd={addToCart}
                        isFavorite={true}
                        onToggleFavorite={toggleFavorite}
                    />
                ))}

                {/* 'Add More Favorites' Placeholder Card */}
                <button
                    onClick={() => onViewChange('FULL_MENU')}
                    className="h-[340px] border-2 border-dashed border-gray-200 rounded-[24px] bg-gray-50/50 flex flex-col items-center justify-center p-8 hover:bg-gray-50 hover:border-gray-300 transition-colors group"
                >
                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-gray-400 mb-4 group-hover:text-orange-500 group-hover:scale-110 transition-all">
                        <Plus size={20} />
                    </div>
                    <h4 className="text-[#1e293b] font-bold mb-2">Add More Favorites</h4>
                    <p className="text-xs text-gray-400 text-center font-medium leading-relaxed px-4">
                        Explore our full menu to discover new dishes.
                    </p>
                </button>

            </div>
        </div>
    );
};

export default Favorites;
