import React from 'react';
import { UtensilsCrossed, User, ChevronDown, Bell } from 'lucide-react';

const Navbar = ({ user, onProfileClick }) => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center shadow-sm backdrop-blur-md bg-white/80">
      
      {/* Brand Section */}
      <div className="flex items-center gap-3">
        <div className="bg-red-600 p-2 rounded-xl shadow-lg shadow-red-100">
          <UtensilsCrossed size={24} className="text-white" />
        </div>
        <div className="hidden sm:block">
          <span className="text-xl font-black tracking-tighter text-gray-900 block leading-tight">SATHYABAMA</span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Canteen Portal</span>
        </div>
      </div>

      {/* Action Section */}
      <div className="flex items-center gap-4">
        {/* Notification Icon (Visual only for project depth) */}
        <button className="p-2 text-gray-400 hover:bg-gray-50 rounded-full transition-colors relative">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
        </button>

        {/* User Profile Trigger */}
        <button 
          onClick={onProfileClick}
          className="flex items-center gap-3 bg-gray-50 hover:bg-gray-100 p-1.5 pr-4 rounded-2xl border border-gray-100 transition-all group"
        >
          {/* Avatar Area */}
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center border border-gray-100 shadow-sm overflow-hidden">
            {user?.photo ? (
              <img src={user.photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              <User size={20} className="text-red-600" />
            )}
          </div>

          {/* User Details */}
          <div className="text-left hidden md:block">
            <p className="text-xs font-black text-gray-900 leading-tight">
              {user?.name || "Kishore V"}
            </p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tight">
              {user?.role || "Student"} • {user?.collegeId || "2026UNI001"}
            </p>
          </div>

          <ChevronDown size={14} className="text-gray-400 group-hover:text-red-600 transition-transform group-hover:translate-y-0.5" />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;