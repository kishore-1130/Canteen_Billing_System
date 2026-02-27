import React from 'react';
import { Trash2, Tag, CheckCircle2, ShoppingCart } from 'lucide-react';

const Cart = ({ cartItems, onRemove, onUpdateQuantity, onCheckout, message, onViewChange }) => {
  const total = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="w-full pb-24">
      {/* Header */}
      <div className="mb-8">
        <h2 className="text-[32px] font-black text-[#0f172a] tracking-tight mb-1">My Cart</h2>
        <p className="text-gray-500 font-medium">Review your selected items and proceed to checkout.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column: Cart Items */}
        <div className="flex-1 space-y-4">
          {cartItems.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center shadow-sm border border-gray-100 flex flex-col items-center justify-center min-h-[400px]">
              <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6">
                <ShoppingCart size={40} className="text-gray-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">Your cart is feeling lonely</h3>
              <p className="text-gray-500 mb-8 max-w-sm">Browse our menu and discover your next favorite meal.</p>
              <button
                onClick={() => onViewChange('FULL_MENU')}
                className="px-8 py-3 bg-[#ff8a00] text-white rounded-full font-bold shadow-md hover:-translate-y-1 transition-transform"
              >
                Go to Menu
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.itemId} className="bg-white rounded-3xl p-5 shadow-[0_4px_12px_rgba(0,0,0,0.02)] border border-gray-100 flex items-center justify-between group">
                {/* Left side: Image and Name/Price */}
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 bg-slate-100 rounded-2xl overflow-hidden flex-shrink-0 flex items-center justify-center border border-gray-50">
                    <span className="text-[10px] font-bold text-gray-400">Image</span>
                  </div>
                  <div>
                    <h4 className="text-[17px] font-black text-[#1e293b] mb-1.5">{item.name}</h4>
                    <p className="text-lg font-black text-[#ff8a00]">₹{item.price}</p>
                  </div>
                </div>

                {/* Right side: Controls */}
                <div className="flex items-center gap-6 pr-2">
                  {/* Quantity Stepper */}
                  <div className="flex items-center bg-gray-50 rounded-full px-1.5 py-1.5 border border-gray-100">
                    <button
                      onClick={() => onUpdateQuantity(item.itemId, -1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-black hover:bg-gray-200 rounded-full transition"
                    >
                      &minus;
                    </button>
                    <span className="w-8 text-center font-bold text-[#1e293b]">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(item.itemId, 1)}
                      className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-black hover:bg-gray-200 rounded-full transition"
                    >
                      +
                    </button>
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => onRemove(item.itemId)}
                    className="w-10 h-10 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Right Column: Order Summary */}
        <div className="w-full lg:w-[400px]">
          <div className="bg-white rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 sticky top-28">
            <h3 className="text-2xl font-black text-[#1e293b] mb-8">Order Summary</h3>

            {/* Line Items */}
            <div className="space-y-5 mb-8 text-[#64748b] font-medium">
              <div className="flex justify-between items-center border-b border-gray-100 pb-6">
                <span>Total Items</span>
                <span className="text-[#1e293b] font-bold">{cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-xl font-black text-[#1e293b]">Total Bill</span>
                <span className="text-[28px] font-black text-[#ff8a00]">₹{total.toFixed(2)}</span>
              </div>
            </div>

            {/* Error/Success Messages */}
            {message && (
              <div className={`p-4 rounded-2xl text-sm mb-6 font-semibold border ${message.includes('Success') ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                {message}
              </div>
            )}

            {/* Actions */}
            <div className="space-y-3 mb-8">
              <button
                onClick={onCheckout}
                disabled={cartItems.length === 0}
                className="w-full py-4 bg-[#ff8a00] text-white rounded-full font-bold text-lg shadow-lg shadow-orange-200/50 hover:bg-[#e67a00] hover:-translate-y-0.5 transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
              >
                Checkout Now <span className="text-xl leading-none">&rarr;</span>
              </button>

              <button
                onClick={() => onViewChange('FULL_MENU')}
                className="w-full py-4 bg-gray-50 text-gray-700 rounded-full font-bold transition-colors hover:bg-gray-100"
              >
                Add more items
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;