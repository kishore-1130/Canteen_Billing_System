import React, { useState } from 'react';
import { Plus, Edit2, Trash2, Search, Filter } from 'lucide-react';

const AdminMenuManager = ({ items, setItems }) => {
    const [searchTerm, setSearchTerm] = useState("");

    const toggleStock = (itemId) => {
        setItems(items.map(item => item.itemId === itemId ? { ...item, inStock: !item.inStock } : item));
    };

    const deleteItem = (itemId) => {
        if (window.confirm("Are you sure you want to remove this item from the menu?")) {
            setItems(items.filter(item => item.itemId !== itemId));
        }
    };

    const filteredItems = items.filter(i => i.name.toLowerCase().includes(searchTerm.toLowerCase()));

    return (
        <div className="w-full">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight">Menu Management</h2>
                    <p className="text-gray-500 font-medium mt-1">Add, update, and manage canteen offerings</p>
                </div>
                <button className="flex items-center gap-2 bg-[#ff8a00] text-white px-6 py-3 rounded-xl font-bold hover:bg-orange-600 transition-all shadow-md shadow-orange-500/20">
                    <Plus size={18} /> Add New Item
                </button>
            </div>

            {/* Toolbar */}
            <div className="flex gap-4 mb-6">
                <div className="relative flex-1 max-w-md">
                    <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search menu items..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-11 pr-4 py-3 bg-white rounded-xl border border-gray-200 outline-none focus:border-orange-200 focus:ring-4 focus:ring-orange-50 transition-all font-medium"
                    />
                </div>
                <button className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-all">
                    <Filter size={18} /> Filters
                </button>
            </div>

            {/* Menu Table */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden text-[15px]">
                <table className="w-full text-left">
                    <thead className="bg-gray-50/50 border-b border-gray-100">
                        <tr>
                            <th className="px-6 py-4 font-bold text-gray-500 text-sm">Item Name</th>
                            <th className="px-6 py-4 font-bold text-gray-500 text-sm">Category</th>
                            <th className="px-6 py-4 font-bold text-gray-500 text-sm">Price</th>
                            <th className="px-6 py-4 font-bold text-gray-500 text-sm text-center">In Stock</th>
                            <th className="px-6 py-4 font-bold text-gray-500 text-sm text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filteredItems.map(item => (
                            <tr key={item.itemId} className="hover:bg-gray-50/50 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className={`w-2 h-2 rounded-full ${item.type === 'non-veg' ? 'bg-red-500' : 'bg-green-500'}`}></div>
                                        <span className="font-bold text-gray-900">{item.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-gray-500 font-medium">{item.category || 'General'}</td>
                                <td className="px-6 py-4 font-black text-gray-900">₹{item.price}</td>
                                <td className="px-6 py-4 text-center">
                                    <button
                                        onClick={() => toggleStock(item.itemId)}
                                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${item.inStock !== false ? 'bg-green-500' : 'bg-gray-200'}`}
                                    >
                                        <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${item.inStock !== false ? 'translate-x-6' : 'translate-x-1'}`} />
                                    </button>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors">
                                            <Edit2 size={16} />
                                        </button>
                                        <button onClick={() => deleteItem(item.itemId)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filteredItems.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-6 py-12 text-center text-gray-400 font-medium">
                                    No menu items found. Try adjusting your search.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

        </div>
    );
};

export default AdminMenuManager;
