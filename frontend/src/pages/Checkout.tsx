import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { ordersAPI } from '../services/api';

const Checkout: React.FC = () => {
    const { cart, getTotalPrice, clearCart } = useCart();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handlePlaceOrder = async () => {
        setLoading(true);
        try {
            const orderData = {
                items: cart.map((item) => ({
                    product_id: item.product_id,
                    quantity: item.quantity,
                })),
            };

            await ordersAPI.create(orderData);
            clearCart();
            alert('Order placed successfully!');
            navigate('/orders');
        } catch (error: any) {
            alert(error.response?.data?.detail || 'Failed to place order');
        } finally {
            setLoading(false);
        }
    };

    if (cart.length === 0) {
        navigate('/cart');
        return null;
    }

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="container mx-auto max-w-2xl">
                <h1 className="section-title">Checkout</h1>

                <div className="glass-card mb-6">
                    <h2 className="text-xl font-semibold text-white mb-4">Order Summary</h2>
                    <div className="space-y-3">
                        {cart.map((item) => (
                            <div key={item.product_id} className="flex justify-between text-gray-300">
                                <span>{item.name} x {item.quantity}</span>
                                <span className="font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="border-t border-dark-600 mt-4 pt-4">
                        <div className="flex justify-between items-center">
                            <span className="text-xl font-semibold text-white">Total</span>
                            <span className="text-3xl font-bold gradient-text">${getTotalPrice().toFixed(2)}</span>
                        </div>
                    </div>
                </div>

                <div className="glass-card mb-6">
                    <h2 className="text-xl font-semibold text-white mb-4">Delivery Information</h2>
                    <p className="text-gray-400">
                        Your order will be delivered to your registered address.
                        Local delivery typically takes 2-3 business days.
                    </p>
                </div>

                <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="w-full btn-primary py-4 text-lg"
                >
                    {loading ? (
                        <span className="flex items-center justify-center">
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Placing order...
                        </span>
                    ) : (
                        'Place Order'
                    )}
                </button>
            </div>
        </div>
    );
};

export default Checkout;
