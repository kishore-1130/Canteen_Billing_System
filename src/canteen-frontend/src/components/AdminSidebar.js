import React from 'react';
import { LayoutDashboard, UtensilsCrossed, ClipboardList, Users, TrendingUp, Settings, LogOut, Coffee } from 'lucide-react';

const AdminSidebar = ({ activeView, setActiveView, onLogout }) => {
    const menuItems = [
        { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
        { id: 'menu', icon: <UtensilsCrossed size={20} />, label: 'Menu Management' },
        { id: 'orders', icon: <ClipboardList size={20} />, label: 'Order Management' },
        { id: 'users', icon: <Users size={20} />, label: 'User Management' },
        { id: 'analytics', icon: <TrendingUp size={20} />, label: 'Analytics' },
        { id: 'settings', icon: <Settings size={20} />, label: 'Settings' }
    ];

    return (
        <div className="w-[280px] h-screen bg-white fixed left-0 top-0 border-r border-gray-100 flex flex-col pt-8 pb-6 px-6 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-50">

            {/* Brand Logo */}
            <div className="flex items-center gap-3 mb-10 px-2 cursor-pointer" onClick={() => setActiveView('dashboard')}>
                <div className="w-10 h-10 bg-[#ff8a00] rounded-xl flex items-center justify-center shadow-lg shadow-orange-500/20 text-white">
                    <Coffee size={24} />
                </div>
                <div>
                    <h1 className="text-xl font-black text-gray-900 tracking-tight leading-none">SmartCanteen</h1>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">Admin Portal</p>
                </div>
            </div>

            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4 px-2">Main Menu</p>

            {/* Navigation Links */}
            <nav className="flex-1 space-y-1">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveView(item.id)}
                        className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold transition-all ${activeView === item.id
                                ? 'bg-[#ff8a00] text-white shadow-md shadow-orange-500/20 translate-x-1'
                                : 'text-gray-500 hover:bg-orange-50 hover:text-[#ff8a00]'
                            }`}
                    >
                        {item.icon}
                        {item.label}
                    </button>
                ))}
            </nav>

            {/* Logout Button */}
            <div className="mt-auto pt-6 border-t border-gray-100">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl font-bold text-red-500 hover:bg-red-50 transition-all hover:translate-x-1"
                >
                    <LogOut size={20} />
                    Logout User
                </button>
            </div>

        </div>
    );
};

export default AdminSidebar;
