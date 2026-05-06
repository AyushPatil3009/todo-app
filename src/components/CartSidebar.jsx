import { useContext } from 'react';
import { CartContext } from '../App';

const CartSidebar = ({ isOpen, onClose }) => {
    const { cartItems } = useContext(CartContext);
    return (
        <>
            {/* 1. The Dark Overlay Background */}
            {isOpen && (
                <div 
                    className="fixed inset-0 bg-black/50 z-40 transition-opacity"
                    onClick={onClose}
                ></div>
            )}
            {/* 2. The Slide-Out Drawer */}
            <div className={`fixed top-0 right-0 h-full w-96 bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col`}>
                
                {/* Header */}
                <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                    <h2 className="text-lg font-bold text-gray-900">Your Cart ({cartItems.length})</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-red-500 font-bold text-xl">&times;</button>
                </div>

                {/* Cart Items List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {cartItems.length === 0 ? (
                        <p className="text-gray-500 text-center mt-10">Your cart is empty.</p>
                    ) : (
                        cartItems.map((item, index) => (
                            <div key={index} className="flex gap-4 border-b pb-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-md flex items-center justify-center shrink-0">
                                    <span className="text-xs text-gray-400"><img src="/src/assets/images/image 23.svg" alt={item.name} className="w-full h-full object-contain" /></span>
                                </div>
                                <div className="flex-1">
                                    <p className="text-xs text-brand-green font-medium">{item.brand}</p>
                                    <h4 className="text-sm font-bold text-gray-900 line-clamp-1">{item.name}</h4>
                                    <p className="text-brand-green font-bold mt-1">{item.price}</p>
                                </div>
                            </div>
                        ))
                    )}
                </div>
                {/* Checkout Footer */}
                {cartItems.length > 0 && (
                    <div className="p-4 border-t bg-gray-50">
                        <button className="w-full bg-brand-green hover:bg-green-700 text-white font-bold py-3 rounded-md transition-colors">
                            Proceed to Checkout
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};

export default CartSidebar;