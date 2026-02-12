import React from 'react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="pt-32 pb-20 px-6 text-center relative overflow-hidden">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="max-w-3xl mx-auto relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
                        <span className="text-sm text-gray-300">Our Story</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6" style={{ fontFamily: 'Space Grotesk' }}>
                        <span className="gradient-text">Connecting</span>
                        <br />
                        <span className="text-white">Communities</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        NearKart was born from a simple idea: the best products are often found right in your neighborhood.
                    </p>
                </div>
            </section>

            {/* Mission */}
            <section className="py-20 px-6">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-4xl font-black text-white mb-6" style={{ fontFamily: 'Space Grotesk' }}>
                                Our <span className="gradient-text">Mission</span>
                            </h2>
                            <p className="text-gray-300 mb-4 leading-relaxed">
                                We believe in the power of local commerce. Every neighborhood has talented artisans, passionate entrepreneurs, and incredible products waiting to be discovered.
                            </p>
                            <p className="text-gray-300 mb-6 leading-relaxed">
                                NearKart bridges the gap between local sellers and their communities, making it effortless to shop locally while enjoying the convenience of modern e-commerce.
                            </p>
                            <div className="grid grid-cols-2 gap-6">
                                {[
                                    { val: '10K+', label: 'Active Sellers' },
                                    { val: '50K+', label: 'Products Listed' },
                                    { val: '100K+', label: 'Happy Customers' },
                                    { val: '500+', label: 'Cities Served' },
                                ].map((stat, i) => (
                                    <div key={i} className="glass-card text-center py-4 px-3">
                                        <div className="text-2xl font-black gradient-text">{stat.val}</div>
                                        <div className="text-xs text-gray-400">{stat.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
                                alt="Local marketplace"
                                className="w-full h-[400px] object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 px-6">
                <div className="container mx-auto max-w-5xl">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl font-black gradient-text mb-3" style={{ fontFamily: 'Space Grotesk' }}>Our Values</h2>
                        <p className="text-gray-300">What drives everything we do</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />,
                                grad: 'from-pink-500 to-red-500',
                                title: 'Community First',
                                desc: 'Every purchase you make directly supports a local business and strengthens your community.'
                            },
                            {
                                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />,
                                grad: 'from-cyan-500 to-blue-500',
                                title: 'Trust & Quality',
                                desc: 'We verify every seller and ensure quality standards so you can shop with confidence.'
                            },
                            {
                                icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />,
                                grad: 'from-green-500 to-emerald-500',
                                title: 'Sustainability',
                                desc: 'Shopping locally reduces shipping distances, carbon footprints, and supports sustainable practices.'
                            },
                        ].map((v, i) => (
                            <div key={i} className="glass-card text-center group hover:scale-105 transition-transform">
                                <div className={`w-16 h-16 mx-auto mb-5 rounded-full bg-gradient-to-br ${v.grad} flex items-center justify-center`}>
                                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">{v.icon}</svg>
                                </div>
                                <h3 className="text-xl font-bold text-white mb-3">{v.title}</h3>
                                <p className="text-gray-300 text-sm leading-relaxed">{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 px-6">
                <div className="container mx-auto max-w-5xl">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl font-black gradient-text mb-3" style={{ fontFamily: 'Space Grotesk' }}>Meet the Team</h2>
                        <p className="text-gray-300">The people behind NearKart</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {[
                            { name: 'Sarah Chen', role: 'CEO & Founder', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop' },
                            { name: 'Marcus Johnson', role: 'CTO', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop' },
                            { name: 'Priya Patel', role: 'Head of Design', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop' },
                            { name: 'Alex Rivera', role: 'Lead Engineer', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop' },
                        ].map((m, i) => (
                            <div key={i} className="text-center group">
                                <div className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-pink-500/50 transition-colors">
                                    <img src={m.img} alt={m.name} className="w-full h-full object-cover" />
                                </div>
                                <h4 className="text-white font-bold">{m.name}</h4>
                                <p className="text-gray-400 text-sm">{m.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6">
                <div className="container mx-auto max-w-3xl">
                    <div className="glass-card text-center p-12 neon-border">
                        <h2 className="text-3xl font-black gradient-text mb-4" style={{ fontFamily: 'Space Grotesk' }}>Join Our Community</h2>
                        <p className="text-gray-300 mb-8">Whether you're a buyer or seller, there's a place for you at NearKart.</p>
                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link to="/products">
                                <button className="btn-primary px-8 py-3 text-base font-semibold">Browse Products</button>
                            </Link>
                            <Link to="/register">
                                <button className="btn-secondary px-8 py-3 text-base font-semibold">Sign Up Free</button>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
