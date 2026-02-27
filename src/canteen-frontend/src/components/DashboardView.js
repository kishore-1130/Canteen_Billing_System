import React from 'react';
import { FileText, ClipboardList, ShoppingCart, Heart, Clock } from 'lucide-react';
import MenuCard from './MenuCard'; // We'll update MenuCard to match the style

const DashboardView = ({ user, filteredItems, addToCart, onViewChange, favorites = [], toggleFavorite, cartCount = 0, activeOrdersCount = 0, totalOrdersCount = 0 }) => {
    // Let's create some dummy stats for now, later we could fetch real ones
    const stats = [
        { title: 'Total Orders', value: totalOrdersCount, icon: FileText, color: 'text-blue-500', bg: 'bg-blue-50' },
        { title: 'Active Orders', value: activeOrdersCount, icon: ClipboardList, color: 'text-orange-500', bg: 'bg-orange-50' },
        { title: 'Cart Items', value: cartCount, icon: ShoppingCart, color: 'text-orange-600', bg: 'bg-orange-50' },
        { title: 'Favorite Items', value: favorites.length, icon: Heart, color: 'text-red-500', bg: 'bg-red-50' },
    ];

    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const dateString = now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    // For popularity, just slice the first 6 items for the "Popular Today" row
    const popularItems = filteredItems.slice(0, 6);

    return (
        <div className="p-8 max-w-6xl mx-auto w-full">
            {/* Header section */}
            <div className="flex justify-between items-start mb-8">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 mb-2 tracking-tight">
                        Welcome back, {user?.fullName?.split(' ')[0] || user?.role || "Student"}!
                    </h2>
                    <p className="text-gray-500 font-medium">Everything is ready for your next meal.</p>
                </div>
                <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-gray-100 shadow-sm font-medium text-sm text-gray-700">
                    <Clock size={16} className="text-orange-500" />
                    <span>{timeString}</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-gray-500">{dateString}</span>
                </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                {stats.map((stat, index) => {
                    const Icon = stat.icon;
                    return (
                        <div key={index} className="bg-white p-5 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-4 ${stat.bg} ${stat.color}`}>
                                <Icon size={20} />
                            </div>
                            <p className="text-xs font-bold text-gray-400 mb-1">{stat.title}</p>
                            <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                        </div>
                    );
                })}
            </div>

            {/* Popular Menu Row */}
            <div className="flex justify-between items-end mb-6">
                <h3 className="text-xl font-bold text-gray-900">Popular Today</h3>
                <button
                    onClick={() => onViewChange('FULL_MENU')}
                    className="text-sm font-bold text-orange-500 hover:underline"
                >
                    View All Menu
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                {popularItems.length > 0 ? (
                    popularItems.map((item, index) => {
                        const badge = index === 0 ? "POPULAR" : index === 3 ? "BEST SELLER" : null;
                        const isNonVeg = item.name.toLowerCase().includes('chicken') || item.name.toLowerCase().includes('egg');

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
                        );
                    })
                ) : (
                    <div className="col-span-full py-12 text-center text-gray-400 font-medium italic bg-white rounded-3xl border border-gray-100">
                        No items matching your search.
                    </div>
                )}
            </div>
        </div>
    );
};

export default DashboardView;
