import React, { useEffect, useState } from 'react';
import { adminAPI } from '../services/api';

const AdminPanel: React.FC = () => {
    const [users, setUsers] = useState<any[]>([]);
    const [orders, setOrders] = useState<any[]>([]);
    const [sellers, setSellers] = useState<any[]>([]);
    const [activeTab, setActiveTab] = useState<'users' | 'orders' | 'sellers'>('users');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, [activeTab]);

    const fetchData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'users') {
                const response = await adminAPI.getAllUsers();
                setUsers(response.data);
            } else if (activeTab === 'orders') {
                const response = await adminAPI.getAllOrders();
                setOrders(response.data);
            } else {
                const response = await adminAPI.getAllSellers();
                setSellers(response.data);
            }
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleToggleBlock = async (sellerId: string, currentStatus: boolean) => {
        try {
            await adminAPI.toggleSellerBlock(sellerId, !currentStatus);
            alert(`Seller ${!currentStatus ? 'blocked' : 'unblocked'} successfully!`);
            fetchData();
        } catch (error: any) {
            alert(error.response?.data?.detail || 'Failed to update seller status');
        }
    };

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="container mx-auto">
                <h1 className="section-title">Admin Panel</h1>

                {/* Tabs */}
                <div className="flex gap-4 mb-8">
                    <button
                        onClick={() => setActiveTab('users')}
                        className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === 'users' ? 'btn-primary' : 'btn-secondary'
                            }`}
                    >
                        Users
                    </button>
                    <button
                        onClick={() => setActiveTab('orders')}
                        className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'
                            }`}
                    >
                        Orders
                    </button>
                    <button
                        onClick={() => setActiveTab('sellers')}
                        className={`px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === 'sellers' ? 'btn-primary' : 'btn-secondary'
                            }`}
                    >
                        Sellers
                    </button>
                </div>

                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
                    </div>
                ) : (
                    <>
                        {/* Users Tab */}
                        {activeTab === 'users' && (
                            <div className="glass-card overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-dark-600">
                                            <th className="text-left py-3 px-4 text-gray-300">Name</th>
                                            <th className="text-left py-3 px-4 text-gray-300">Email</th>
                                            <th className="text-left py-3 px-4 text-gray-300">Role</th>
                                            <th className="text-left py-3 px-4 text-gray-300">Joined</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((user) => (
                                            <tr key={user.id} className="border-b border-dark-700">
                                                <td className="py-3 px-4 text-white">{user.name}</td>
                                                <td className="py-3 px-4 text-gray-400">{user.email}</td>
                                                <td className="py-3 px-4">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${user.role === 'admin' ? 'bg-red-500/20 text-red-400' :
                                                            user.role === 'seller' ? 'bg-blue-500/20 text-blue-400' :
                                                                'bg-green-500/20 text-green-400'
                                                        }`}>
                                                        {user.role}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4 text-gray-400">
                                                    {new Date(user.created_at).toLocaleDateString()}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Orders Tab */}
                        {activeTab === 'orders' && (
                            <div className="space-y-4">
                                {orders.map((order) => (
                                    <div key={order.id} className="glass-card">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <p className="text-sm text-gray-500">Order ID</p>
                                                <p className="text-white font-mono">{order.id.substring(0, 8)}...</p>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-sm font-semibold ${order.status === 'delivered' ? 'bg-green-500/20 text-green-400' :
                                                    order.status === 'cancelled' ? 'bg-red-500/20 text-red-400' :
                                                        'bg-yellow-500/20 text-yellow-400'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </div>
                                        <div className="mt-4 flex justify-between">
                                            <span className="text-gray-400">
                                                {new Date(order.created_at).toLocaleDateString()}
                                            </span>
                                            <span className="text-2xl font-bold gradient-text">${order.total_price}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Sellers Tab */}
                        {activeTab === 'sellers' && (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {sellers.map((seller) => (
                                    <div key={seller.id} className="card">
                                        <h3 className="text-xl font-bold text-white mb-2">{seller.shop_name}</h3>
                                        <p className="text-gray-400 text-sm mb-4">{seller.description || 'No description'}</p>
                                        <div className="flex items-center justify-between mb-4">
                                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${seller.is_blocked ? 'bg-red-500/20 text-red-400' : 'bg-green-500/20 text-green-400'
                                                }`}>
                                                {seller.is_blocked ? 'Blocked' : 'Active'}
                                            </span>
                                            <span className="text-sm text-gray-500">
                                                {new Date(seller.created_at).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <button
                                            onClick={() => handleToggleBlock(seller.id, seller.is_blocked)}
                                            className={`w-full py-2 rounded-lg font-semibold transition-colors ${seller.is_blocked
                                                    ? 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                                                    : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                                                }`}
                                        >
                                            {seller.is_blocked ? 'Unblock Seller' : 'Block Seller'}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
};

export default AdminPanel;
