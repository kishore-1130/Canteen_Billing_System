import React from 'react';

const OrdersPanel = ({ orders = [] }) => {
    // We'll create some mock orders for the UI feel if none exist
    const displayOrders = orders.length > 0 ? orders : [
        {
            id: "SC-9821",
            status: "PREPARING",
            items: [
                { qty: 1, name: "Chicken Biryani" },
                { qty: 2, name: "Apple Juice (300 ml)" }
            ],
            estimatedTime: "10 mins"
        },
        {
            id: "SC-9745",
            status: "READY",
            items: [
                { qty: 1, name: "Ghee Dosai" }
            ],
        }
    ];

    return (
        <div className="w-80 h-screen bg-white border-l border-gray-100 flex flex-col p-6 fixed right-0 top-0 overflow-y-auto no-scrollbar">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Current Orders</h2>
                <div className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 text-xs font-bold flex items-center justify-center">
                    {displayOrders.length}
                </div>
            </div>

            {/* Orders List */}
            <div className="flex flex-col gap-4 mb-8">
                {displayOrders.map((order, idx) => (
                    <div key={idx} className={`rounded-2xl border p-4 shadow-sm bg-white ${order.status === 'READY' ? 'border-green-400' : 'border-orange-300'}`}>
                        <div className="flex justify-between items-start mb-3">
                            <div>
                                <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Order ID</p>
                                <p className="text-sm font-black text-gray-900">#{order.id}</p>
                            </div>

                            {order.status === 'PREPARING' && (
                                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-orange-50 text-orange-600 text-[10px] font-bold">
                                    <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse"></div>
                                    Preparing
                                </div>
                            )}
                            {order.status === 'READY' && (
                                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-bold">
                                    Ready to Pick
                                </div>
                            )}
                        </div>

                        <div className="space-y-2 mb-4">
                            {order.items.map((item, i) => (
                                <div key={i} className="flex items-start gap-3">
                                    <div className="text-xs font-bold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">{item.qty}x</div>
                                    <div className="text-sm font-medium text-gray-700 leading-tight">{item.name}</div>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center justify-between border-t border-dashed border-gray-200 pt-3">
                            {order.status === 'PREPARING' ? (
                                <>
                                    <p className="text-xs font-medium text-gray-400 italic">Estimated: {order.estimatedTime}</p>
                                    <button className="text-xs font-bold text-gray-500 hover:text-orange-500 transition">Track Order</button>
                                </>
                            ) : (
                                <button className="w-full py-2 bg-orange-500 text-white rounded-xl text-xs font-bold shadow-md shadow-orange-200 hover:bg-orange-600 transition">
                                    Show Pick-up QR
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default OrdersPanel;
