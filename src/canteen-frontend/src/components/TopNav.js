import React from 'react';
import { Search, Bell, ShoppingCart } from 'lucide-react';

const TopNav = ({ user, searchTerm, setSearchTerm, cartCount, onViewChange }) => {
    return (
        <div className="h-20 bg-white border-b border-gray-100 flex items-center justify-between px-8 sticky top-0 z-40 w-full">
            {/* Search */}
            <div className="relative w-full max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                    type="text"
                    placeholder="Search for meals..."
                    className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-full outline-none focus:ring-2 focus:ring-orange-500 transition-all text-sm font-medium"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-6">
                {/* Actions */}
                <div className="flex items-center gap-3">
                    <button className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-orange-50 hover:text-orange-500 transition-colors relative">
                        <Bell size={18} />
                        <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                    </button>

                    <button
                        onClick={() => onViewChange('CART')}
                        className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-500 hover:bg-orange-50 hover:text-orange-500 transition-colors relative"
                    >
                        <ShoppingCart size={18} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-500 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold text-white">
                                {cartCount}
                            </span>
                        )}
                    </button>
                </div>

                {/* Vertical Divider */}
                <div className="h-8 w-px bg-gray-200"></div>

                {/* Profile Summary */}
                <div className="flex items-center gap-3 cursor-pointer" onClick={() => onViewChange('PROFILE')}>
                    <div className="text-right">
                        <p className="text-sm font-bold text-gray-800 leading-tight">{user?.fullName || user?.role || "Student"}</p>
                        <p className="text-xs text-gray-500">{user?.role === 'STAFF' ? 'Staff ID' : 'Student ID'}: {user?.collegeId || "Unknown"}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-bold border-2 border-white shadow-sm overflow-hidden uppercase">
                        {user?.fullName ? user.fullName.charAt(0) : (user?.role ? user.role.charAt(0) : 'S')}
                        {/* If we had a profile picture URL, it would go here */}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TopNav;
