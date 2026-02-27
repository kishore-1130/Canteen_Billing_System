import React, { useState } from 'react';
import AdminSidebar from './AdminSidebar';
import AdminMenuManager from './AdminMenuManager';
import AdminOrderManager from './AdminOrderManager';

// Mock sub-views for incomplete sections
const ComingSoon = ({ title }) => (
  <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
    <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mb-4">
      <span className="text-2xl">🚧</span>
    </div>
    <h3 className="text-xl font-black text-gray-900 mb-1">{title}</h3>
    <p className="font-medium text-sm">This module is under development.</p>
  </div>
);

// Admin Home Dashboard View
const AdminHome = () => (
  <div className="w-full">
    <div className="flex justify-between items-center mb-8">
      <div>
        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Admin Dashboard</h2>
        <p className="text-gray-500 font-medium mt-1">Sathyabama University Central Control</p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white p-6 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100">
        <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-3">Today's Revenue</p>
        <h3 className="text-3xl font-black text-green-600 mb-1">₹4,250</h3>
        <p className="text-sm font-bold text-gray-400">+12% from yesterday</p>
      </div>
      <div className="bg-white p-6 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100">
        <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-3">This Week</p>
        <h3 className="text-3xl font-black text-gray-900 mb-1">₹28,400</h3>
        <p className="text-sm font-bold text-gray-400">On track for target</p>
      </div>
      <div className="bg-white p-6 rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 relative overflow-hidden">
        <p className="text-[11px] font-black uppercase tracking-widest text-gray-400 mb-3">Critical Alerts</p>
        <h3 className="text-3xl font-black text-red-500 mb-1">2 Items</h3>
        <p className="text-sm font-bold text-gray-400">Low stock warning</p>
        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-red-50 rounded-full mix-blend-multiply"></div>
      </div>
    </div>
  </div>
);

const AdminDashboard = ({ onLogout, menuItems, setMenuItems }) => {
  const [activeView, setActiveView] = useState('dashboard');

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard': return <AdminHome />;
      case 'menu': return <AdminMenuManager items={menuItems} setItems={setMenuItems} />;
      case 'orders': return <AdminOrderManager />;
      case 'users': return <ComingSoon title="User Management" />;
      case 'analytics': return <ComingSoon title="Analytics & Reports" />;
      case 'settings': return <ComingSoon title="System Settings" />;
      default: return <AdminHome />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50/50">
      <AdminSidebar activeView={activeView} setActiveView={setActiveView} onLogout={onLogout} />

      {/* Main Content Area - offset by sidebar width */}
      <div className="flex-1 ml-[280px] p-8 md:p-12">
        <div className="max-w-6xl mx-auto h-full">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;