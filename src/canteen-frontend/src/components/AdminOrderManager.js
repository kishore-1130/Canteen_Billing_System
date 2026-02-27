import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { RefreshCw, Search, Hash, CreditCard, ChevronRight } from 'lucide-react';

const AdminOrderManager = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    const fetchOrders = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://localhost:8080/api/orders/all');
            setOrders(res.data.sort((a, b) => b.orderId - a.orderId));
            setLoading(false);
        } catch (err) {
            console.error("Failed to fetch admin data", err);
            // Fallback mock data for design purposes if backend is down
            setOrders([
                { orderId: 1042, user: { name: "Kishore V", collegeId: "4921" }, transactionId: "TXN982374", paymentMethod: "UPI", status: "PREPARING", totalAmount: 150, items: [{ name: "Chicken Biryani", quantity: 1 }, { name: "Coke", quantity: 1 }] },
                { orderId: 1041, user: { name: "Rahul S", collegeId: "3821" }, transactionId: "TXN982373", paymentMethod: "CARD", status: "COMPLETED", totalAmount: 50, items: [{ name: "Ghee Dosai", quantity: 1 }] },
                { orderId: 1040, user: { name: "Priya M", collegeId: "ADMIN" }, transactionId: "WALK-IN", paymentMethod: "CASH", status: "PENDING", totalAmount: 25, items: [{ name: "Egg Puffs", quantity: 1 }] }
            ]);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchOrders();
        const interval = setInterval(fetchOrders, 30000);
        return () => clearInterval(interval);
    }, []);

    const getStatusColor = (status) => {
        switch (status) {
            case 'COMPLETED': return 'bg-green-100 text-green-700 border-green-200';
            case 'PREPARING': return 'bg-orange-100 text-orange-700 border-orange-200';
            case 'PENDING': return 'bg-blue-100 text-blue-700 border-blue-200';
            default: return 'bg-gray-100 text-gray-700 border-gray-200';
        }
    };

    const filteredOrders = orders.filter(o =>
        o.orderId.toString().includes(searchTerm) ||
        o.user?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        o.transactionId?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">Order Management</h2>
                    <p className="text-gray-500 font-medium mt-1">Track and update live canteen orders</p>
                </div>
                <button onClick={fetchOrders} className="flex items-center gap-2 bg-white border border-gray-200 text-gray-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-all shadow-sm">
                    <RefreshCw size={18} className={loading ? "animate-spin text-[#ff8a00]" : "text-gray-400"} /> Refresh
                </button>
            </div>

            {/* Toolbar */}
            <div className="flex gap-4 mb-6">
                <div className="relative flex-1 max-w-md">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search by Order ID, Name, or Transaction..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-gray-200 outline-none focus:border-orange-200 focus:ring-4 focus:ring-orange-50 transition-all font-medium"
                    />
                </div>
            </div>

            {/* Modern Order Table */}
            <div className="bg-white rounded-3xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] border border-gray-100 overflow-hidden text-[15px]">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-5 text-xs font-black uppercase text-gray-400 tracking-widest">Order Details</th>
                            <th className="px-6 py-5 text-xs font-black uppercase text-gray-400 tracking-widest">Customer</th>
                            <th className="px-6 py-5 text-xs font-black uppercase text-gray-400 tracking-widest">Payment</th>
                            <th className="px-6 py-5 text-xs font-black uppercase text-gray-400 tracking-widest">Status</th>
                            <th className="px-6 py-5 text-xs font-black uppercase text-gray-400 tracking-widest text-right">Amount</th>
                            <th className="px-6 py-5 text-xs font-black uppercase text-gray-400 tracking-widest"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filteredOrders.map(order => (
                            <tr key={order.orderId} className="hover:bg-gray-50/50 transition-all group">
                                <td className="px-6 py-5">
                                    <div className="flex flex-col">
                                        <span className="font-black text-gray-900">#{order.orderId}</span>
                                        <span className="text-xs font-medium text-gray-400 mt-1 line-clamp-1">
                                            {order.items?.map(i => `${i.quantity}x ${i.name}`).join(', ') || 'Various Items'}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex flex-col">
                                        <span className="font-bold text-gray-700">{order.user?.name || 'Unknown'}</span>
                                        <span className="text-xs font-bold text-gray-400">{order.user?.collegeId || 'N/A'}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <div className="flex flex-col gap-1 items-start">
                                        <div className="flex items-center gap-1.5 text-xs font-bold text-gray-600 bg-gray-100 px-2.5 py-1 rounded-md">
                                            <CreditCard size={12} className="text-gray-400" /> {order.paymentMethod || 'UPI'}
                                        </div>
                                        <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-100 w-fit">
                                            <Hash size={10} /> {order.transactionId || 'WALK-IN'}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-5">
                                    <select
                                        value={order.status || 'PENDING'}
                                        onChange={(e) => console.log("Update status to", e.target.value)}
                                        className={`appearance-none px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest border outline-none cursor-pointer ${getStatusColor(order.status || 'PENDING')}`}
                                    >
                                        <option value="PENDING">PENDING</option>
                                        <option value="PREPARING">PREPARING</option>
                                        <option value="READY">READY</option>
                                        <option value="COMPLETED">COMPLETED</option>
                                    </select>
                                </td>
                                <td className="px-6 py-5 font-black text-gray-900 text-right text-lg">₹{order.totalAmount}</td>
                                <td className="px-6 py-5 text-right">
                                    <button className="p-2 text-gray-300 hover:text-[#ff8a00] hover:bg-orange-50 rounded-xl transition-colors">
                                        <ChevronRight size={20} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {filteredOrders.length === 0 && (
                    <div className="p-20 text-center text-gray-400 font-medium">No orders found matching '{searchTerm}'.</div>
                )}
            </div>
        </div>
    );
};

export default AdminOrderManager;
