import React, { useState } from 'react';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', email: '', subject: '', message: '' });
    };

    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="pt-32 pb-16 px-6 text-center relative overflow-hidden">
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>
                <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] pointer-events-none"></div>

                <div className="max-w-3xl mx-auto relative z-10">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
                        <span className="text-sm text-gray-300">We're here to help</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6" style={{ fontFamily: 'Space Grotesk' }}>
                        <span className="text-white">Get in </span>
                        <span className="gradient-text">Touch</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-xl mx-auto">
                        Have a question, suggestion, or want to partner with us? We'd love to hear from you.
                    </p>
                </div>
            </section>

            {/* Contact Content */}
            <section className="py-16 px-6">
                <div className="container mx-auto max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                        {/* Contact Info */}
                        <div className="lg:col-span-2 space-y-8">
                            <div>
                                <h3 className="text-2xl font-black text-white mb-6" style={{ fontFamily: 'Space Grotesk' }}>
                                    Contact <span className="gradient-text">Info</span>
                                </h3>
                            </div>

                            {[
                                {
                                    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
                                    color: 'text-pink-400',
                                    title: 'Email',
                                    value: 'support@nearkart.com',
                                    sub: 'We reply within 24 hours'
                                },
                                {
                                    icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />,
                                    color: 'text-cyan-400',
                                    title: 'Phone',
                                    value: '+1 (555) 123-4567',
                                    sub: 'Mon-Fri, 9am-6pm EST'
                                },
                                {
                                    icon: <><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></>,
                                    color: 'text-yellow-400',
                                    title: 'Office',
                                    value: '123 Commerce Street',
                                    sub: 'San Francisco, CA 94105'
                                },
                            ].map((info, i) => (
                                <div key={i} className="glass-card flex items-start gap-4 py-5 px-6">
                                    <div className={`w-12 h-12 rounded-full bg-white/5 flex items-center justify-center flex-shrink-0 ${info.color}`}>
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{info.icon}</svg>
                                    </div>
                                    <div>
                                        <h4 className="text-white font-bold text-sm mb-1">{info.title}</h4>
                                        <p className="text-gray-200">{info.value}</p>
                                        <p className="text-gray-500 text-sm">{info.sub}</p>
                                    </div>
                                </div>
                            ))}

                            {/* Social Links */}
                            <div>
                                <h4 className="text-white font-bold mb-4">Follow Us</h4>
                                <div className="flex gap-3">
                                    {['Twitter', 'GitHub', 'Instagram', 'LinkedIn'].map((platform, i) => (
                                        <a key={i} href="#" className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-400 text-sm hover:bg-gradient-to-r hover:from-pink-500 hover:to-orange-500 hover:text-white hover:border-transparent transition-all duration-300">
                                            {platform}
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Contact Form */}
                        <div className="lg:col-span-3">
                            <div className="glass-card">
                                <h3 className="text-2xl font-black text-white mb-6" style={{ fontFamily: 'Space Grotesk' }}>
                                    Send a <span className="gradient-text">Message</span>
                                </h3>

                                {submitted && (
                                    <div className="mb-6 px-4 py-3 rounded-xl bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
                                        Message sent successfully! We'll get back to you soon.
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="space-y-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                                            <input
                                                type="text"
                                                value={formData.name}
                                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                                placeholder="John Doe"
                                                className="input-field"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                                            <input
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="john@example.com"
                                                className="input-field"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Subject</label>
                                        <select
                                            value={formData.subject}
                                            onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                            className="input-field appearance-none cursor-pointer"
                                            style={{ backgroundColor: 'rgba(15, 12, 41, 0.9)', color: '#fff' }}
                                            required
                                        >
                                            <option value="" style={{ backgroundColor: '#1a1640', color: '#fff' }}>Select a subject</option>
                                            <option value="general" style={{ backgroundColor: '#1a1640', color: '#fff' }}>General Inquiry</option>
                                            <option value="seller" style={{ backgroundColor: '#1a1640', color: '#fff' }}>Seller Support</option>
                                            <option value="buyer" style={{ backgroundColor: '#1a1640', color: '#fff' }}>Buyer Support</option>
                                            <option value="partnership" style={{ backgroundColor: '#1a1640', color: '#fff' }}>Partnership</option>
                                            <option value="feedback" style={{ backgroundColor: '#1a1640', color: '#fff' }}>Feedback</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                                        <textarea
                                            value={formData.message}
                                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                            placeholder="How can we help you?"
                                            rows={5}
                                            className="input-field resize-none"
                                            required
                                        />
                                    </div>
                                    <button type="submit" className="btn-primary w-full py-4 text-base font-semibold">
                                        Send Message
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-20 px-6">
                <div className="container mx-auto max-w-3xl">
                    <div className="text-center mb-14">
                        <h2 className="text-4xl font-black gradient-text mb-3" style={{ fontFamily: 'Space Grotesk' }}>FAQ</h2>
                        <p className="text-gray-300">Frequently asked questions</p>
                    </div>
                    <div className="space-y-4">
                        {[
                            { q: 'How do I become a seller on NearKart?', a: 'Simply register for a free account and choose "Seller" as your role. You can start listing products immediately after verification.' },
                            { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, digital wallets, and bank transfers. Sellers can choose their preferred payout method.' },
                            { q: 'How does local delivery work?', a: 'Sellers in your area offer same-day or next-day delivery. The delivery zone is determined by the seller\'s location radius.' },
                            { q: 'Is there a fee for sellers?', a: 'NearKart charges a small commission per sale. There are no monthly fees or listing charges — you only pay when you make a sale.' },
                        ].map((faq, i) => (
                            <div key={i} className="glass-card py-5 px-6">
                                <h4 className="text-white font-bold mb-2">{faq.q}</h4>
                                <p className="text-gray-400 text-sm leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
