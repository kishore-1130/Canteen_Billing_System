import React from 'react';
import {
    LayoutDashboard,
    UtensilsCrossed,
    ShoppingBag,
    ShoppingCart,
    Heart,
    User,
    LogOut
} from 'lucide-react';

const Sidebar = ({ currentView, onViewChange, onLogout }) => {
    const navItems = [
        { id: 'MENU', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'FULL_MENU', label: 'Menu', icon: UtensilsCrossed },
        { id: 'ORDERS', label: 'My Orders', icon: ShoppingBag },
        { id: 'CART', label: 'Cart', icon: ShoppingCart },
        { id: 'FAVORITES', label: 'Favorites', icon: Heart },
    ];

    return (
        <div className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col fixed left-0 top-0">
            {/* Logo */}
            <div className="p-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-md">
                    <UtensilsCrossed size={20} />
                </div>
                <h1 className="text-xl font-black text-gray-800 tracking-tight">
                    Smart<span className="text-orange-500">Canteen</span>
                </h1>
            </div>

            {/* Navigation */}
            <div className="flex-grow px-4 mt-4 space-y-2">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentView === item.id;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onViewChange(item.id)}
                            className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all ${isActive
                                    ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                                    : 'text-gray-500 hover:bg-orange-50 hover:text-orange-600'
                                }`}
                        >
                            <Icon size={20} />
                            {item.label}
                        </button>
                    );
                })}

                <div className="pt-6 pb-2">
                    <p className="px-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Settings</p>
                </div>
                <button
                    onClick={() => onViewChange('PROFILE')}
                    className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all ${currentView === 'PROFILE'
                            ? 'bg-orange-500 text-white shadow-md shadow-orange-200'
                            : 'text-gray-500 hover:bg-orange-50 hover:text-orange-600'
                        }`}
                >
                    <User size={20} />
                    Profile
                </button>
            </div>

            {/* Logout */}
            <div className="p-4 border-t border-gray-100">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-4 px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl font-medium transition-all"
                >
                    <LogOut size={20} />
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
