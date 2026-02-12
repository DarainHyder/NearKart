import React, { useEffect, useState } from 'react';
import { ordersAPI } from '../services/api';

const Orders: React.FC = () => {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const response = await ordersAPI.getMyOrders();
                setOrders(response.data);
            } catch (error) {
                console.error('Failed to fetch orders:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchOrders();
    }, []);

    const getStatusColor = (status: string) => {
        const colors: any = {
            pending: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
            processing: 'bg-blue-500/20 text-blue-400 border-blue-500/50',
            shipped: 'bg-purple-500/20 text-purple-400 border-purple-500/50',
            delivered: 'bg-green-500/20 text-green-400 border-green-500/50',
            cancelled: 'bg-red-500/20 text-red-400 border-red-500/50',
        };
        return colors[status] || colors.pending;
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="container mx-auto max-w-4xl">
                <h1 className="section-title">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-400 text-lg">No orders yet</p>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order) => (
                            <div key={order.id} className="glass-card">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <p className="text-sm text-gray-500">Order ID</p>
                                        <p className="text-white font-mono">{order.id.substring(0, 8)}...</p>
                                    </div>
                                    <span className={`px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(order.status)}`}>
                                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                                    </span>
                                </div>

                                <div className="border-t border-dark-600 pt-4">
                                    <div className="flex justify-between items-center">
                                        <div>
                                            <p className="text-sm text-gray-500">Order Date</p>
                                            <p className="text-white">{new Date(order.created_at).toLocaleDateString()}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-sm text-gray-500">Total</p>
                                            <p className="text-2xl font-bold gradient-text">${order.total_price}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
