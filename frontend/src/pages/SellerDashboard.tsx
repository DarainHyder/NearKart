import React, { useEffect, useState } from 'react';
import { productsAPI } from '../services/api';

const SellerDashboard: React.FC = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [showForm, setShowForm] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        stock: '',
        category: 'Electronics',
        image_url: '',
    });
    const [loading, setLoading] = useState(false);

    const categories = ['Electronics', 'Fashion', 'Groceries', 'Home & Garden', 'Sports', 'Books'];

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            const response = await productsAPI.getAll();
            setProducts(response.data);
        } catch (error) {
            console.error('Failed to fetch products:', error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (editingProduct) {
                await productsAPI.update(editingProduct.id, formData);
                alert('Product updated successfully!');
            } else {
                await productsAPI.create(formData);
                alert('Product created successfully!');
            }

            setShowForm(false);
            setEditingProduct(null);
            setFormData({ name: '', description: '', price: '', stock: '', category: 'Electronics', image_url: '' });
            fetchProducts();
        } catch (error: any) {
            alert(error.response?.data?.detail || 'Failed to save product');
        } finally {
            setLoading(false);
        }
    };

    const handleEdit = (product: any) => {
        setEditingProduct(product);
        setFormData({
            name: product.name,
            description: product.description || '',
            price: product.price,
            stock: product.stock,
            category: product.category,
            image_url: product.image_url || '',
        });
        setShowForm(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this product?')) return;

        try {
            await productsAPI.delete(id);
            alert('Product deleted successfully!');
            fetchProducts();
        } catch (error: any) {
            alert(error.response?.data?.detail || 'Failed to delete product');
        }
    };

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="container mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="section-title mb-0">Seller Dashboard</h1>
                    <button
                        onClick={() => {
                            setShowForm(!showForm);
                            setEditingProduct(null);
                            setFormData({ name: '', description: '', price: '', stock: '', category: 'Electronics', image_url: '' });
                        }}
                        className="btn-primary"
                    >
                        {showForm ? 'Cancel' : '+ Add Product'}
                    </button>
                </div>

                {showForm && (
                    <div className="glass-card mb-8">
                        <h2 className="text-2xl font-bold text-white mb-6">
                            {editingProduct ? 'Edit Product' : 'Add New Product'}
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Product Name</label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="input-field"
                                        required
                                    >
                                        {categories.map((cat) => (
                                            <option key={cat} value={cat}>{cat}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="input-field"
                                    rows={3}
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Price ($)</label>
                                    <input
                                        type="number"
                                        step="0.01"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                        className="input-field"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-300 mb-2">Stock</label>
                                    <input
                                        type="number"
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                        className="input-field"
                                        required
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">Image URL</label>
                                <input
                                    type="url"
                                    value={formData.image_url}
                                    onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                    className="input-field"
                                    placeholder="https://example.com/image.jpg"
                                />
                            </div>

                            <button type="submit" disabled={loading} className="btn-primary w-full">
                                {loading ? 'Saving...' : editingProduct ? 'Update Product' : 'Add Product'}
                            </button>
                        </form>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {products.map((product) => (
                        <div key={product.id} className="card">
                            <div className="aspect-square bg-dark-700 rounded-lg mb-4 overflow-hidden">
                                {product.image_url ? (
                                    <img src={product.image_url} alt={product.name} className="w-full h-full object-cover" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center">
                                        <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                            <span className="inline-block px-3 py-1 bg-primary-500/20 text-primary-400 text-xs rounded-full mb-2">
                                {product.category}
                            </span>
                            <h3 className="text-lg font-semibold text-white mb-2">{product.name}</h3>
                            <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-2xl font-bold text-primary-400">${product.price}</span>
                                <span className="text-sm text-gray-500">{product.stock} in stock</span>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => handleEdit(product)} className="btn-secondary flex-1 text-sm py-2">
                                    Edit
                                </button>
                                <button onClick={() => handleDelete(product.id)} className="bg-red-500/20 text-red-400 hover:bg-red-500/30 px-4 py-2 rounded-lg transition-colors text-sm">
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {products.length === 0 && !showForm && (
                    <div className="text-center py-12">
                        <p className="text-gray-400 text-lg">No products yet. Add your first product to get started!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SellerDashboard;
