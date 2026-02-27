import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import MenuCard from './MenuCard';

const FullMenu = ({ items, addToCart, favorites = [], toggleFavorite }) => {
    const [activeCategory, setActiveCategory] = useState("All");

    const categories = ["All", "Veg", "Non-Veg", "Snacks", "Drinks", "Combos"];

    // Helper to determine category based on item name (mimicking backend data categorization)
    const getItemCategory = (name) => {
        const lowerName = name.toLowerCase();

        // Drinks
        if (lowerName.includes('juice') || lowerName.includes('lassi') || lowerName.includes('milk') || lowerName.includes('soda') || lowerName.includes('coffee') || lowerName.includes('tea') || lowerName.includes('boost') || lowerName.includes('horlicks')) {
            return "Drinks";
        }
        // Non-Veg
        if (lowerName.includes('chicken') || lowerName.includes('egg')) {
            return "Non-Veg";
        }
        // Snacks
        if (lowerName.includes('vadai') || lowerName.includes('samosa') || lowerName.includes('puff') || lowerName.includes('chaat') || lowerName.includes('puri') || lowerName.includes('cutlet') || lowerName.includes('bajji')) {
            return "Snacks";
        }
        // Combos (Just an example if they exist, else empty)
        if (lowerName.includes('combo') || lowerName.includes('meal')) {
            return "Combos";
        }
        // Default to Veg (since mostly South Indian breakfast is veg)
        return "Veg";
    };

    // Filter items based on active category
    const filteredItems = items.filter(item => {
        if (activeCategory === "All") return true;
        const itemCat = getItemCategory(item.name);
        return itemCat === activeCategory;
    });

    return (
        <div className="p-8 max-w-6xl mx-auto w-full pb-24">
            {/* Header Section */}
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-[32px] font-black text-[#0f172a] tracking-tight mb-1">Menu</h2>
                    <p className="text-gray-500 font-medium">Browse all available food items from our kitchen</p>
                </div>

                {/* Sort Dropdown */}
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-full shadow-sm text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                    Sort by: Relevant <ChevronDown size={14} className="text-gray-400" />
                </button>
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-3 mb-10">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-5 py-2 rounded-full text-sm font-bold transition-all shadow-sm ${activeCategory === cat
                            ? 'bg-[#ff8a00] text-white border-transparent'
                            : 'bg-white text-gray-600 border border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid of Menu Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                {filteredItems.length > 0 ? (
                    filteredItems.map((item, index) => {
                        // Let's add badges pseudo-randomly for visual fidelity
                        let badge = null;
                        if (index % 7 === 0) badge = "POPULAR";
                        else if (index % 11 === 0) badge = "BEST SELLER";

                        // Determine Veg/Non-Veg for the layout dot
                        const isNonVeg = getItemCategory(item.name) === "Non-Veg";

                        return (
                            <MenuCard
                                key={item.itemId}
                                item={item}
                                onAdd={addToCart}
                                badge={badge}
                                isNonVeg={isNonVeg}
                                isFavorite={favorites.includes(item.itemId)}
                                onToggleFavorite={toggleFavorite}
                            />
                        )
                    })
                ) : (
                    <div className="col-span-full py-16 text-center text-gray-400 font-medium italic bg-white rounded-3xl border border-gray-100 shadow-sm">
                        No {activeCategory.toLowerCase()} items currently available.
                    </div>
                )}
            </div>

            {/* Load More Button */}
            {filteredItems.length > 0 && (
                <div className="flex justify-center">
                    <button className="px-8 py-3 bg-white border border-[#ff8a00] text-[#ff8a00] rounded-full font-bold shadow-sm hover:bg-[#fff9f0] transition-colors">
                        Load More Items
                    </button>
                </div>
            )}
        </div>
    );
};

export default FullMenu;
