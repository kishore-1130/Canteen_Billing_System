import React from 'react';
import { Search, Bell, ShoppingCart, MapPin, ExternalLink, QrCode, RotateCcw, FileText, ChevronRight } from 'lucide-react';

const MyOrders = () => {
    const orders = [
        {
            id: "SC-9821",
            date: "Oct 24, 2023",
            time: "12:45 PM",
            status: "Preparing",
            amount: "25.50",
            items: "1x Grilled Salmon Bowl, 2x Fresh Lemonade",
            counter: "A2"
        },
        {
            id: "SC-9740",
            date: "Oct 23, 2023",
            time: "01:20 PM",
            status: "Ready",
            amount: "18.25",
            items: "1x Vegan Burger, 1x Sweet Potato Fries",
            counter: "B1"
        },
        {
            id: "SC-9612",
            date: "Oct 20, 2023",
            time: "12:15 PM",
            status: "Completed",
            amount: "12.50",
            items: "2x Cappuccino, 1x Butter Croissant",
            counter: "Counter C"
        }
    ];

    const getStatusColor = (status) => {
        switch (status) {
            case 'Preparing': return 'bg-[#fff7ed] text-[#fb923c] border-[#ffedd5]';
            case 'Ready': return 'bg-[#f0fdf4] text-[#22c55e] border-[#dcfce7]';
            case 'Completed': return 'bg-[#f8fafc] text-[#64748b] border-[#f1f5f9]';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    return (
        <div className="p-8 max-w-6xl mx-auto w-full pb-24">
            {/* Header Section */}
            <div className="mb-8">
                <h2 className="text-[32px] font-black text-[#0f172a] tracking-tight mb-1">My Orders</h2>
                <p className="text-gray-500 font-medium">Track and manage your recent canteen orders</p>
            </div>

            {/* Orders List */}
            <div className="space-y-6 mb-12">
                {orders.map((order) => (
                    <div key={order.id} className="bg-white rounded-[32px] border border-gray-100 shadow-[0_4px_20px_rgba(0,0,0,0.02)] p-8">
                        <div className="flex justify-between items-start mb-8 pb-6 border-b border-gray-50">
                            <div className="flex items-center gap-3">
                                <h3 className="text-xl font-black text-[#1e293b]">Order #{order.id}</h3>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>
                            <div className="text-right">
                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Total Amount</p>
                                <p className="text-2xl font-black text-[#ff8a00]">₹{order.amount}</p>
                            </div>
                        </div>

                        <p className="text-sm text-gray-400 font-bold mb-6 italic">{order.date} | {order.time}</p>

                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300">
                                    <ShoppingCart size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold text-[#1e293b]">{order.items}</h4>
                                    <p className="text-xs text-gray-400 font-medium mt-1">Pickup Counter: {order.counter}</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                {order.status === 'Preparing' && (
                                    <button className="px-6 py-3 bg-[#ff8a00] text-white rounded-full font-bold text-sm shadow-lg shadow-orange-100 hover:bg-[#e67a00] transition flex items-center gap-2">
                                        <ExternalLink size={14} /> Track Order
                                    </button>
                                )}
                                {order.status === 'Ready' && (
                                    <button className="px-6 py-3 bg-[#ff8a00] text-white rounded-full font-bold text-sm shadow-lg shadow-orange-100 hover:bg-[#e67a00] transition flex items-center gap-2">
                                        <QrCode size={14} /> Get QR Code
                                    </button>
                                )}
                                {order.status === 'Completed' && (
                                    <button className="px-6 py-3 bg-[#fff7ed] text-[#ff8a00] rounded-full font-bold text-sm hover:bg-[#ffedd5] transition flex items-center gap-2">
                                        <RotateCcw size={14} /> Reorder
                                    </button>
                                )}

                                <button className="px-6 py-3 bg-white border border-gray-100 text-gray-700 rounded-full font-bold text-sm hover:bg-gray-50 transition flex items-center gap-2">
                                    {order.status === 'Completed' ? <><FileText size={14} /> View Receipt</> : 'View Details'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Canteen Locations */}
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-black text-[#1e293b]">Canteen Locations</h3>
                    <button className="text-[#ff8a00] font-black text-sm flex items-center gap-1 hover:gap-2 transition-all">
                        View Full Map <ChevronRight size={14} />
                    </button>
                </div>

                <div className="relative w-full h-[300px] bg-slate-200 rounded-[40px] overflow-hidden border-8 border-white shadow-xl group">
                    {/* Mock Map Texture */}
                    <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,_#cbd5e1_1px,_transparent_1px)] bg-[length:24px_24px]"></div>

                    {/* Mock Street Lines */}
                    <div className="absolute top-1/2 left-0 w-full h-8 bg-white/50 -rotate-12 transform -translate-y-1/2"></div>
                    <div className="absolute top-0 left-1/3 w-8 h-full bg-white/50 rotate-6"></div>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="relative flex flex-col items-center">
                            <div className="bg-white px-4 py-2 rounded-xl shadow-lg border border-gray-100 mb-2 relative animate-bounce">
                                <p className="text-[10px] font-black text-[#1e293b] whitespace-nowrap">Smart Canteen Pickup A2</p>
                                <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-white rotate-45 border-r border-b border-gray-100"></div>
                            </div>
                            <div className="w-8 h-8 bg-[#ff8a00] rounded-full flex items-center justify-center shadow-2xl border-4 border-white">
                                <MapPin size={16} className="text-white" />
                            </div>
                        </div>
                    </div>

                    <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
                        <h4 className="text-4xl font-black text-[#1e293b]/20 tracking-tighter uppercase whitespace-nowrap select-none">Canteen Campus</h4>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MyOrders;
