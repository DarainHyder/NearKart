import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../services/api';

const Products: React.FC = () => {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');

    const categories = ['Electronics', 'Fashion', 'Groceries', 'Home & Garden', 'Sports', 'Books'];

    const sampleProducts = [
        { id: 1, name: "Wireless Headphones Pro", price: 89.99, image_url: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop", category: "Electronics", description: "Premium sound quality with active noise cancellation and 30-hour battery life", stock: 45 },
        { id: 2, name: "Smart Watch Ultra", price: 249.99, image_url: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop", category: "Electronics", description: "Advanced fitness tracking with GPS and heart rate monitoring", stock: 32 },
        { id: 3, name: "Vintage Leather Backpack", price: 79.99, image_url: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop", category: "Fashion", description: "Handcrafted genuine leather backpack with laptop compartment", stock: 18 },
        { id: 4, name: "Artisan Coffee Maker", price: 129.99, image_url: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop", category: "Home & Garden", description: "Pour-over coffee brewer with precision temperature control", stock: 22 },
        { id: 5, name: "Air Max Running Shoes", price: 119.99, image_url: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop", category: "Sports", description: "Lightweight breathable running shoes with responsive cushioning", stock: 55 },
        { id: 6, name: "Cinema Camera Lens 50mm", price: 449.99, image_url: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=500&h=500&fit=crop", category: "Electronics", description: "Professional cinema lens with stunning bokeh and razor sharp focus", stock: 8 },
        { id: 7, name: "Organic Fresh Fruits Box", price: 34.99, image_url: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=500&h=500&fit=crop", category: "Groceries", description: "Seasonal organic fruits delivered fresh from local farms", stock: 100 },
        { id: 8, name: "Designer Denim Jacket", price: 149.99, image_url: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop", category: "Fashion", description: "Premium washed denim jacket with modern slim fit", stock: 25 },
        { id: 9, name: "Indoor Plant Collection", price: 49.99, image_url: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=500&h=500&fit=crop", category: "Home & Garden", description: "Set of 3 low-maintenance indoor plants with decorative pots", stock: 40 },
        { id: 10, name: "Bluetooth Speaker", price: 69.99, image_url: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop", category: "Electronics", description: "360-degree surround sound with waterproof design", stock: 60 },
        { id: 11, name: "Yoga Mat Premium", price: 39.99, image_url: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=500&h=500&fit=crop", category: "Sports", description: "Extra thick eco-friendly yoga mat with alignment marks", stock: 75 },
        { id: 12, name: "Bestseller Book Collection", price: 59.99, image_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=500&h=500&fit=crop", category: "Books", description: "Curated collection of top-rated fiction and non-fiction bestsellers", stock: 90 },
    ];

    useEffect(() => {
        fetchProducts();
    }, [search, category]);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const params: any = {};
            if (search) params.search = search;
            if (category) params.category = category;

            const response = await productsAPI.getAll(params);
            if (response.data && response.data.length > 0) {
                setProducts(response.data);
            } else {
                // Use sample products filtered by category/search
                let filtered = sampleProducts;
                if (category) filtered = filtered.filter(p => p.category === category);
                if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
                setProducts(filtered);
            }
        } catch (error) {
            // Fallback to sample products
            let filtered = sampleProducts;
            if (category) filtered = filtered.filter(p => p.category === category);
            if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
            setProducts(filtered);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen py-8 px-4">
            <div className="container mx-auto">
                <div className="text-center mb-12 pt-20">
                    <h1 className="text-5xl font-black gradient-text mb-3" style={{ fontFamily: 'Space Grotesk' }}>All Products</h1>
                    <p className="text-gray-300 text-lg">Browse our complete collection</p>
                </div>

                {/* Filters */}
                <div className="glass-card mb-10 max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Search Products</label>
                            <div className="relative">
                                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search by name..."
                                    className="input-field pl-12"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-2">Category</label>
                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                                className="input-field appearance-none cursor-pointer"
                                style={{
                                    backgroundColor: 'rgba(15, 12, 41, 0.9)',
                                    color: '#ffffff',
                                }}
                            >
                                <option value="" style={{ backgroundColor: '#1a1640', color: '#ffffff' }}>All Categories</option>
                                {categories.map((cat) => (
                                    <option key={cat} value={cat} style={{ backgroundColor: '#1a1640', color: '#ffffff' }}>{cat}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </div>

                {/* Category Pills */}
                <div className="flex flex-wrap gap-3 justify-center mb-10">
                    <button
                        onClick={() => setCategory('')}
                        className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${category === ''
                                ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-lg'
                                : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10'
                            }`}
                    >
                        All
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setCategory(cat === category ? '' : cat)}
                            className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${category === cat
                                    ? 'bg-gradient-to-r from-pink-500 to-orange-500 text-white shadow-lg'
                                    : 'bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Products Grid */}
                {loading ? (
                    <div className="flex justify-center py-12">
                        <div className="spinner"></div>
                    </div>
                ) : products.length === 0 ? (
                    <div className="text-center py-12">
                        <svg className="w-16 h-16 mx-auto text-gray-600 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-gray-400 text-lg">No products found</p>
                        <p className="text-gray-500 text-sm mt-2">Try adjusting your search or filters</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <Link key={product.id} to={`/product/${product.id}`}>
                                <div className="card group cursor-pointer h-full">
                                    <div className="aspect-square rounded-2xl mb-4 overflow-hidden">
                                        {product.image_url ? (
                                            <img
                                                src={product.image_url}
                                                alt={product.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                            />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-white/5 to-white/10">
                                                <svg className="w-16 h-16 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                    <span className="inline-block px-3 py-1 bg-gradient-to-r from-pink-500 to-orange-500 text-white text-xs font-bold rounded-full mb-3">
                                        {product.category}
                                    </span>
                                    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-pink-400 transition-colors">
                                        {product.name}
                                    </h3>
                                    <p className="text-gray-400 text-sm mb-3 line-clamp-2">{product.description}</p>
                                    <div className="flex items-center justify-between mt-auto">
                                        <span className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">${product.price}</span>
                                        <span className="text-sm text-gray-500">{product.stock} in stock</span>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Products;
