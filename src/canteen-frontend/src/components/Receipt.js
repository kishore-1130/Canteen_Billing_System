import React from 'react';
import { CheckCircle, Printer } from 'lucide-react';

const Receipt = ({ order, onNewOrder }) => {
  return (
    <div className="max-w-md mx-auto bg-white p-8 rounded-3xl shadow-2xl border-t-8 border-green-500 text-center">
      <CheckCircle size={60} className="text-green-500 mx-auto mb-4" />
      <h2 className="text-2xl font-black text-gray-800">Payment Successful!</h2>
      <p className="text-gray-500 mb-2 font-medium">Order ID: #{order.orderId}</p>

      <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 p-4 rounded-xl mb-6 text-sm font-semibold">
        Please show this receipt and your Order ID at the canteen counter to collect your food.
      </div>

      <div className="bg-gray-50 p-4 rounded-xl text-left space-y-2 mb-6">
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Date & Day:</span>
          <span className="font-bold text-gray-800">{order.orderDay}, {new Date().toLocaleDateString()}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-gray-500">Time:</span>
          <span className="font-bold text-gray-800">{new Date(order.orderTimestamp).toLocaleTimeString()}</span>
        </div>
        <hr />
        <div className="flex justify-between text-lg font-black">
          <span>Amount Paid:</span>
          <span>₹{order.totalAmount}</span>
        </div>
      </div>

      <button onClick={() => window.print()} className="flex items-center gap-2 justify-center w-full bg-gray-800 text-white py-3 rounded-xl mb-3">
        <Printer size={18} /> Print Receipt
      </button>
      <button onClick={onNewOrder} className="text-red-600 font-bold hover:underline">
        Place Another Order
      </button>
    </div>
  );
};

export default Receipt;