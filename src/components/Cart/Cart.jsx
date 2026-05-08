
import React from 'react';
import { useCart } from '../../Providers/CartProvider';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, Trash2 } from 'lucide-react';

const Cart = () => {
    const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal } = useCart();

    if (!isCartOpen) return null;

    return (
        <div className="fixed inset-0 z-[9999] overflow-hidden">
            <div className="absolute inset-0 bg-black bg-opacity-50 transition-opacity" onClick={() => setIsCartOpen(false)}></div>
            <div className="fixed inset-y-0 right-0 max-w-full flex">
                <style>
                    {`
                        @keyframes slideInRight {
                            from { transform: translateX(100%); }
                            to { transform: translateX(0); }
                        }
                    `}
                </style>
                <div
                    className="w-screen max-w-md pointer-events-auto"
                    style={{ animation: 'slideInRight 0.3s ease-out' }}
                >
                    <div className="h-full flex flex-col bg-white shadow-xl overflow-y-scroll">
                        <div className="px-4 py-6 sm:px-6 bg-orange-50">
                            <div className="flex items-start justify-between">
                                <h2 className="text-lg font-medium text-gray-900 border-b-2 border-orange-500 pb-2">Shopping Cart</h2>
                                <div className="ml-3 h-7 flex items-center">
                                    <button
                                        type="button"
                                        className="-m-2 p-2 text-gray-400 hover:text-gray-500"
                                        onClick={() => setIsCartOpen(false)}
                                    >
                                        <span className="sr-only">Close panel</span>
                                        <X className="h-6 w-6" aria-hidden="true" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 py-6 overflow-y-auto px-4 sm:px-6">
                            {cartItems.length === 0 ? (
                                <div className="text-center py-10">
                                    <p className="text-gray-500 text-lg">Your cart is empty.</p>
                                    <button
                                        type="button"
                                        className="mt-4 text-orange-600 font-medium hover:text-orange-500"
                                        onClick={() => setIsCartOpen(false)}
                                    >
                                        Continue Shopping
                                        <span aria-hidden="true"> &rarr;</span>
                                    </button>
                                </div>
                            ) : (
                                <div className="flow-root">
                                    <ul role="list" className="-my-6 divide-y divide-gray-200">
                                        {cartItems.map((product) => (
                                            <li key={product.id} className="py-6 flex">
                                                <div className="flex-shrink-0 w-24 h-24 border border-gray-200 rounded-md overflow-hidden">
                                                    <img
                                                        src={product.img}
                                                        alt={product.title}
                                                        className="w-full h-full object-center object-cover"
                                                    />
                                                </div>

                                                <div className="ml-4 flex-1 flex flex-col">
                                                    <div>
                                                        <div className="flex justify-between text-base font-medium text-gray-900">
                                                            <h3>
                                                                <Link to="#" onClick={() => setIsCartOpen(false)}>{product.title}</Link>
                                                            </h3>
                                                            <p className="ml-4">₹{product.price * product.quantity}</p>
                                                        </div>
                                                        <p className="mt-1 text-sm text-gray-500">{product.category}</p>
                                                    </div>
                                                    <div className="flex-1 flex items-end justify-between text-sm">
                                                        <div className="flex items-center space-x-2 border rounded-md p-1">
                                                            <button
                                                                type="button"
                                                                className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                                                                onClick={() => updateQuantity(product.id, Math.max(1, product.quantity - 1))}
                                                            >
                                                                <Minus className="h-4 w-4" />
                                                            </button>
                                                            <span className="font-medium px-2">{product.quantity}</span>
                                                            <button
                                                                type="button"
                                                                className="p-1 text-gray-600 hover:bg-gray-100 rounded"
                                                                onClick={() => updateQuantity(product.id, product.quantity + 1)}
                                                            >
                                                                <Plus className="h-4 w-4" />
                                                            </button>
                                                        </div>

                                                        <div className="flex">
                                                            <button
                                                                type="button"
                                                                className="font-medium text-red-600 hover:text-red-500 p-2 flex items-center"
                                                                onClick={() => removeFromCart(product.id)}
                                                            >
                                                                <Trash2 className="h-4 w-4 mr-1" />
                                                                Remove
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {cartItems.length > 0 && (
                            <div className="border-t border-gray-200 py-6 px-4 sm:px-6 bg-gray-50">
                                <div className="flex justify-between text-base font-medium text-gray-900">
                                    <p>Subtotal</p>
                                    <p>₹{cartTotal}</p>
                                </div>
                                <p className="mt-0.5 text-sm text-gray-500">Shipping and taxes calculated at checkout.</p>
                                <div className="mt-6">
                                    <Link
                                        to="/checkout" // Assuming you have a checkout route, or we can build one later
                                        className="flex justify-center items-center px-6 py-3 border border-transparent rounded-md shadow-sm text-base font-medium text-white bg-orange-600 hover:bg-orange-700 w-full"
                                        onClick={() => setIsCartOpen(false)}
                                    >
                                        Checkout
                                    </Link>
                                </div>
                                <div className="mt-6 flex justify-center text-sm text-center text-gray-500">
                                    <p>
                                        or{' '}
                                        <button
                                            type="button"
                                            className="text-orange-600 font-medium hover:text-orange-500"
                                            onClick={() => setIsCartOpen(false)}
                                        >
                                            Continue Shopping<span aria-hidden="true"> &rarr;</span>
                                        </button>
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
