import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { productsAPI } from '../services/api';


/* Canvas-based dot bubble that follows mouse with amoeba wobble — zero lag */
const DotBubble: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const mouseRef = useRef({ x: -500, y: -500 });
    const smoothMouse = useRef({ x: -500, y: -500 });

    useEffect(() => {
        const handleMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };
        };
        window.addEventListener('mousemove', handleMove);
        return () => window.removeEventListener('mousemove', handleMove);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Seeded pseudo-random
        const seed = (n: number) => { let s = (n * 9301 + 49297) % 233280; return s / 233280; };

        // Each dot: base angle, base radius, size, opacity, wobble speed & phase for amoeba
        interface Dot { angle: number; baseRadius: number; size: number; opacity: number; wobbleSpeed: number; wobblePhase: number; wobbleAmp: number; }
        const dots: Dot[] = [];

        const makeDot = (angle: number, baseRadius: number, size: number, opacity: number, idx: number): Dot => ({
            angle, baseRadius, size, opacity,
            wobbleSpeed: 0.3 + seed(idx * 31) * 0.8,   // different speeds
            wobblePhase: seed(idx * 47) * Math.PI * 2,  // different start phases
            wobbleAmp: baseRadius * (0.08 + seed(idx * 59) * 0.12), // 8-20% radius wobble
        });

        // Ring 1
        for (let i = 0; i < 14; i++) {
            const base = 80 + (seed(i * 17 + 3) - 0.5) * 36;
            dots.push(makeDot((i / 14) * Math.PI * 2, base, 2.8, 0.35, i));
        }
        // Ring 2
        for (let i = 0; i < 22; i++) {
            const base = 140 + (seed((i + 50) * 17 + 3) - 0.5) * 63;
            dots.push(makeDot((i / 22) * Math.PI * 2 + 0.12, base, 2.2, 0.25, i + 50));
        }
        // Ring 3
        for (let i = 0; i < 30; i++) {
            const base = 210 + (seed((i + 100) * 17 + 3) - 0.5) * 94;
            dots.push(makeDot((i / 30) * Math.PI * 2 + 0.08, base, 2, 0.18, i + 100));
        }
        // Ring 4
        for (let i = 0; i < 38; i++) {
            const base = 270 + (seed((i + 150) * 17 + 3) - 0.5) * 121;
            dots.push(makeDot((i / 38) * Math.PI * 2, base, 1.6, 0.10, i + 150));
        }
        // Scattered inner fill
        for (let i = 0; i < 30; i++) {
            dots.push(makeDot(
                seed(i * 7) * Math.PI * 2,
                seed(i * 13) * 180,
                1.5 + seed(i * 3) * 2.5,
                0.1 + seed(i * 11) * 0.2,
                i + 200,
            ));
        }

        let animId: number;
        const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
        resize();
        window.addEventListener('resize', resize);

        let t = 0;
        const draw = () => {
            t += 0.016; // ~60fps time step
            // Smooth follow
            smoothMouse.current.x += (mouseRef.current.x - smoothMouse.current.x) * 0.08;
            smoothMouse.current.y += (mouseRef.current.y - smoothMouse.current.y) * 0.08;
            const mx = smoothMouse.current.x;
            const my = smoothMouse.current.y;

            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Pre-set fill style for white dots (batch similar opacities)
            for (const dot of dots) {
                // Amoeba wobble: radius oscillates over time
                const r = dot.baseRadius + Math.sin(t * dot.wobbleSpeed + dot.wobblePhase) * dot.wobbleAmp;
                const x = mx + Math.cos(dot.angle) * r;
                const y = my + Math.sin(dot.angle) * r;
                ctx.beginPath();
                ctx.arc(x, y, dot.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,255,255,${dot.opacity})`;
                ctx.fill();
            }

            animId = requestAnimationFrame(draw);
        };
        draw();

        return () => {
            cancelAnimationFrame(animId);
            window.removeEventListener('resize', resize);
        };
    }, []);

    return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none z-[1]" />;
};

/* Headphone 3D tilt — uses direct DOM manipulation via ref, no React re-renders */
const useHeadphoneTilt = (headphoneRef: React.RefObject<HTMLDivElement | null>) => {
    const mouseRef = useRef({ nx: 0, ny: 0 });
    useEffect(() => {
        const handleMove = (e: MouseEvent) => {
            mouseRef.current = {
                nx: (e.clientX / window.innerWidth - 0.5) * 2,
                ny: (e.clientY / window.innerHeight - 0.5) * 2,
            };
        };
        window.addEventListener('mousemove', handleMove);
        return () => window.removeEventListener('mousemove', handleMove);
    }, []);

    useEffect(() => {
        let animId: number;
        let smoothNx = 0, smoothNy = 0;
        const tick = () => {
            smoothNx += (mouseRef.current.nx - smoothNx) * 0.05;
            smoothNy += (mouseRef.current.ny - smoothNy) * 0.05;
            const el = headphoneRef.current;
            if (el) {
                const scrollY = window.scrollY;
                const rotY = (scrollY * 0.4) % 360;
                const tiltX = smoothNy * 12;
                const tiltY = smoothNx * 12;
                const translateDown = scrollY * 0.35;
                const scale = Math.max(0.2, 1 - scrollY * 0.0002);
                el.style.transform = `translateY(${translateDown}px) rotateY(${rotY + tiltY}deg) rotateX(${tiltX}deg) scale(${scale})`;
            }
            animId = requestAnimationFrame(tick);
        };
        tick();
        return () => cancelAnimationFrame(animId);
    }, [headphoneRef]);
};

/* Count-up hook */
const useCountUp = (end: number, duration = 2000) => {
    const [val, setVal] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const started = useRef(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting && !started.current) {
                started.current = true;
                let start = 0;
                const step = end / (duration / 16);
                const tick = () => {
                    start += step;
                    if (start >= end) { setVal(end); return; }
                    setVal(Math.floor(start));
                    requestAnimationFrame(tick);
                };
                tick();
            }
        }, { threshold: 0.5 });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [end, duration]);
    return { val, ref };
};

/* Scroll-reveal wrapper */
const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({ children, delay = 0, className = '' }) => {
    const ref = useRef<HTMLDivElement>(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.15 });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, []);
    return (
        <div ref={ref} className={className} style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(40px)',
            transition: `opacity 0.7s ${delay}ms cubic-bezier(.16,1,.3,1), transform 0.7s ${delay}ms cubic-bezier(.16,1,.3,1)`
        }}>
            {children}
        </div>
    );
};

/* ───────────── main component ───────────── */
const Home: React.FC = () => {
    const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [heroReady, setHeroReady] = useState(false);
    const headphoneRef = useRef<HTMLDivElement>(null);
    useHeadphoneTilt(headphoneRef);

    useEffect(() => { setTimeout(() => setHeroReady(true), 200); }, []);

    useEffect(() => {
        const fetchProducts = async () => {
            try { const r = await productsAPI.getAll({ limit: 6 }); setFeaturedProducts(r.data); }
            catch { /* fallback below */ }
            finally { setLoading(false); }
        };
        fetchProducts();
    }, []);

    const sampleProducts = [
        { id: 1, name: "Wireless Headphones", price: 89.99, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&h=500&fit=crop", category: "Electronics", description: "Premium sound quality with noise cancellation" },
        { id: 2, name: "Smart Watch", price: 199.99, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&h=500&fit=crop", category: "Electronics", description: "Track your fitness and stay connected" },
        { id: 3, name: "Leather Backpack", price: 79.99, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop", category: "Fashion", description: "Stylish and durable for everyday use" },
        { id: 4, name: "Coffee Maker", price: 129.99, image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=500&h=500&fit=crop", category: "Home", description: "Brew perfect coffee every morning" },
        { id: 5, name: "Running Shoes", price: 119.99, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop", category: "Sports", description: "Comfortable and performance-ready" },
        { id: 6, name: "Camera Lens", price: 449.99, image: "https://images.unsplash.com/photo-1606800052052-a08af7148866?w=500&h=500&fit=crop", category: "Electronics", description: "Capture stunning professional photos" }
    ];
    const displayProducts = featuredProducts.length > 0 ? featuredProducts : sampleProducts;

    // stats
    const s1 = useCountUp(10000);
    const s2 = useCountUp(50000);
    const s3 = useCountUp(100000);

    const categories = [
        { name: 'Electronics', img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=400&fit=crop', color: 'from-blue-500 to-cyan-500' },
        { name: 'Fashion', img: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&h=400&fit=crop', color: 'from-pink-500 to-rose-500' },
        { name: 'Home & Garden', img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=400&fit=crop', color: 'from-green-500 to-emerald-500' },
        { name: 'Sports', img: 'https://images.unsplash.com/photo-1461896836934-bd45ba8a0a55?w=400&h=400&fit=crop', color: 'from-orange-500 to-amber-500' },
        { name: 'Books', img: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=400&fit=crop', color: 'from-purple-500 to-violet-500' },
        { name: 'Groceries', img: 'https://images.unsplash.com/photo-1619566636858-adf3ef46400b?w=400&h=400&fit=crop', color: 'from-yellow-500 to-orange-500' },
    ];

    return (
        <div className="min-h-screen relative overflow-x-hidden">
            {/* ────── CSS-in-JS animations ────── */}
            <style>{`
                @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
                @keyframes hero-text-up { 0%{opacity:0;transform:translateY(60px)} 100%{opacity:1;transform:translateY(0)} }
                @keyframes hero-badge { 0%{opacity:0;transform:translateY(20px) scale(0.8)} 100%{opacity:1;transform:translateY(0) scale(1)} }
                .anim-text-up { animation: hero-text-up .9s cubic-bezier(.16,1,.3,1) both; }
                .anim-badge  { animation: hero-badge .7s cubic-bezier(.34,1.56,.64,1) both; }
                .marquee-track { animation: marquee 25s linear infinite; }
                .marquee-track:hover { animation-play-state: paused; }
            `}</style>

            {/* ────── FIXED 3D PRODUCT (background) ────── */}
            <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0" style={{ perspective: '1200px' }}>
                <div ref={headphoneRef} style={{
                    transformStyle: 'preserve-3d', transition: 'transform 0.15s ease-out',
                }}>
                    <img src="https://pngimg.com/uploads/headphones/headphones_PNG7648.png" alt="Headphones"
                        className="w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] object-contain select-none"
                        style={{ filter: 'drop-shadow(0 40px 60px rgba(0,0,0,0.45)) drop-shadow(0 0 90px rgba(255,107,107,0.25))' }}
                        draggable={false} loading="lazy"
                    />
                </div>
            </div>

            {/* ═══════════════ HERO ═══════════════ */}
            <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 z-10 overflow-hidden">

                {/* ── Canvas dot bubble — follows mouse, zero lag ── */}
                <DotBubble />

                {/* Hero content */}
                <div className="relative z-10 max-w-4xl mx-auto">
                    {heroReady && (
                        <>
                            <div className="anim-badge inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8"
                                style={{ animationDelay: '0.1s' }}>
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                <span className="text-sm text-gray-300 font-medium">🚀 Trusted by 10K+ Local Sellers</span>
                            </div>

                            <h1 className="mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                <span className="anim-text-up block text-5xl md:text-7xl lg:text-[5.5rem] font-black text-white leading-[1.05]"
                                    style={{ animationDelay: '0.3s' }}>
                                    Every <span className="gradient-text">Purchase,</span>
                                </span>
                                <span className="anim-text-up block text-5xl md:text-7xl lg:text-[5.5rem] font-black text-white leading-[1.05]"
                                    style={{ animationDelay: '0.5s' }}>
                                    A Neighbor's <span className="gradient-text">Dream.</span>
                                </span>
                            </h1>

                            <p className="anim-text-up text-lg md:text-xl text-gray-300/90 max-w-xl mx-auto mb-10 leading-relaxed"
                                style={{ animationDelay: '0.7s' }}>
                                Behind every product is a real person, a real story, a real dream.<br className="hidden md:block" />
                                Shop from your neighbors. Grow your community.
                            </p>

                            <div className="anim-text-up flex flex-wrap gap-4 justify-center mb-14" style={{ animationDelay: '0.9s' }}>
                                <Link to="/products">
                                    <button className="group relative px-10 py-4 rounded-full font-bold text-white overflow-hidden shadow-2xl shadow-pink-500/20 hover:shadow-pink-500/40 transition-shadow duration-500">
                                        <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500"></span>
                                        <span className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-pink-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></span>
                                        <span className="relative z-10 flex items-center gap-2 text-base tracking-wide">
                                            Shop Now
                                            <svg className="w-5 h-5 group-hover:translate-x-2 group-hover:scale-110 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                            </svg>
                                        </span>
                                    </button>
                                </Link>
                                <Link to="/register">
                                    <button className="group relative px-10 py-4 rounded-full font-bold overflow-hidden">
                                        <span className="absolute inset-0 rounded-full border-2 border-cyan-400/60 group-hover:border-transparent transition-colors duration-300"></span>
                                        <span className="absolute inset-0 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                                        <span className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-500" style={{ boxShadow: '0 0 40px rgba(72,219,251,0.6)' }}></span>
                                        <span className="relative z-10 flex items-center gap-2 text-base text-cyan-400 group-hover:text-white transition-colors duration-300 tracking-wide">
                                            <svg className="w-5 h-5 group-hover:rotate-[360deg] transition-transform duration-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                            </svg>
                                            Start Selling
                                        </span>
                                    </button>
                                </Link>
                            </div>
                        </>
                    )}
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                    <span className="text-gray-500 text-xs uppercase tracking-widest">Scroll</span>
                    <div className="w-5 h-9 rounded-full border-2 border-white/20 flex justify-center pt-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-white/60 animate-bounce"></div>
                    </div>
                </div>
            </section>

            {/* ═══════════════ INFINITE MARQUEE ═══════════════ */}
            <section className="relative z-10 py-8 border-y border-white/5 overflow-hidden" style={{ background: 'rgba(15,12,41,0.7)' }}>
                <div className="flex whitespace-nowrap">
                    <div className="marquee-track flex gap-12 items-center px-6">
                        {[...Array(2)].map((_, rep) => (
                            <React.Fragment key={rep}>
                                {['⚡ Electronics', '👗 Fashion', '🏠 Home & Garden', '⚽ Sports', '📚 Books', '🥑 Groceries', '💎 Premium Quality', '🚀 Fast Delivery', '✅ Verified Sellers', '🌍 Shop Local'].map((t, i) => (
                                    <span key={`${rep}-${i}`} className="text-gray-400 text-lg font-semibold flex items-center gap-3">
                                        {t}
                                        <span className="w-2 h-2 rounded-full bg-gradient-to-r from-pink-500 to-cyan-500 inline-block"></span>
                                    </span>
                                ))}
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ STATS ═══════════════ */}
            <section className="relative z-10 py-20 px-6" style={{ background: 'linear-gradient(180deg, rgba(15,12,41,0.8) 0%, rgba(15,12,41,0.85) 100%)' }}>
                <div className="container mx-auto max-w-5xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { ...s1, suffix: '+', label: 'Active Sellers', icon: '🏪', color: 'from-pink-500 to-rose-500' },
                            { ...s2, suffix: '+', label: 'Products Listed', icon: '📦', color: 'from-cyan-500 to-blue-500' },
                            { ...s3, suffix: '+', label: 'Happy Customers', icon: '😊', color: 'from-yellow-500 to-orange-500' },
                        ].map((stat, i) => (
                            <Reveal key={i} delay={i * 150}>
                                <div ref={stat.ref} className="glass-card text-center group hover:scale-105 transition-transform">
                                    <div className="text-4xl mb-3">{stat.icon}</div>
                                    <div className={`text-4xl md:text-5xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
                                        {stat.val.toLocaleString()}{stat.suffix}
                                    </div>
                                    <div className="text-gray-400 text-sm mt-2 font-medium">{stat.label}</div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ CATEGORIES ═══════════════ */}
            <section className="relative z-10 py-24 px-6" style={{ background: 'linear-gradient(180deg, rgba(15,12,41,0.85) 0%, rgba(15,12,41,0.9) 100%)' }}>
                <div className="container mx-auto max-w-6xl">
                    <Reveal>
                        <div className="text-center mb-14">
                            <span className="text-sm text-pink-400 font-bold uppercase tracking-widest mb-3 block">Explore</span>
                            <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Space Grotesk' }}>
                                Shop by <span className="gradient-text">Category</span>
                            </h2>
                        </div>
                    </Reveal>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                        {categories.map((cat, i) => (
                            <Reveal key={i} delay={i * 100}>
                                <Link to="/products">
                                    <div className="relative group rounded-3xl overflow-hidden cursor-pointer h-52 md:h-64">
                                        <img src={cat.img} alt={cat.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>
                                        <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500`}></div>
                                        <div className="absolute bottom-0 left-0 right-0 p-5">
                                            <h3 className="text-white text-lg font-bold group-hover:translate-y-[-4px] transition-transform duration-300">{cat.name}</h3>
                                            <span className="text-white/0 group-hover:text-white/70 text-sm transition-colors duration-500 flex items-center gap-1">
                                                Explore →
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ HOW IT WORKS ═══════════════ */}
            <section className="relative z-10 py-24 px-6" style={{ background: 'linear-gradient(180deg, rgba(15,12,41,0.9) 0%, rgba(15,12,41,0.88) 100%)' }}>
                <div className="container mx-auto max-w-5xl">
                    <Reveal>
                        <div className="text-center mb-16">
                            <span className="text-sm text-cyan-400 font-bold uppercase tracking-widest mb-3 block">Simple Process</span>
                            <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Space Grotesk' }}>
                                How it <span className="gradient-text">Works</span>
                            </h2>
                        </div>
                    </Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative">
                        {/* Connecting line (hidden on mobile) */}
                        <div className="hidden md:block absolute top-16 left-[20%] right-[20%] h-[2px] bg-gradient-to-r from-pink-500 via-cyan-500 to-yellow-500 opacity-30"></div>

                        {[
                            { step: '01', title: 'Browse Products', desc: 'Explore unique products from verified local sellers in your neighborhood', icon: '🔍', color: 'from-pink-500 to-rose-500' },
                            { step: '02', title: 'Add to Cart', desc: 'Pick your favorites, customize quantities, and review your order', icon: '🛒', color: 'from-cyan-500 to-blue-500' },
                            { step: '03', title: 'Get Delivered', desc: 'Same-day local delivery right to your doorstep. Fresh and fast!', icon: '🚀', color: 'from-yellow-500 to-orange-500' },
                        ].map((s, i) => (
                            <Reveal key={i} delay={i * 200}>
                                <div className="text-center relative">
                                    <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${s.color} flex items-center justify-center text-3xl shadow-xl transform hover:rotate-6 hover:scale-110 transition-all duration-300`}>
                                        {s.icon}
                                    </div>
                                    <span className="text-5xl font-black text-white/5 absolute top-[-10px] left-1/2 -translate-x-1/2" style={{ fontFamily: 'Space Grotesk' }}>{s.step}</span>
                                    <h3 className="text-xl font-bold text-white mb-2">{s.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed max-w-[260px] mx-auto">{s.desc}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ FEATURES ═══════════════ */}
            <section className="relative z-10 py-24 px-6" style={{ background: 'linear-gradient(180deg, rgba(15,12,41,0.88) 0%, rgba(15,12,41,0.92) 100%)' }}>
                <div className="container mx-auto max-w-5xl">
                    <Reveal>
                        <div className="text-center mb-14">
                            <span className="text-sm text-yellow-400 font-bold uppercase tracking-widest mb-3 block">Why Choose Us</span>
                            <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Space Grotesk' }}>
                                The <span className="gradient-text">NearKart</span> Advantage
                            </h2>
                        </div>
                    </Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { icon: '💰', grad: 'from-pink-500 to-orange-500', title: 'Best Prices', desc: 'Direct from sellers — no middlemen, no markups. Save up to 40%.' },
                            { icon: '🛡️', grad: 'from-cyan-500 to-blue-500', title: 'Verified Sellers', desc: 'Every seller is verified and reviewed by our community.' },
                            { icon: '⚡', grad: 'from-yellow-500 to-orange-500', title: 'Same-Day Delivery', desc: 'Get your products delivered the same day, fresh and fast.' },
                        ].map((f, i) => (
                            <Reveal key={i} delay={i * 150}>
                                <div className="glass-card text-center group hover:scale-105 transition-all duration-300 hover:border-white/30">
                                    <div className={`w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br ${f.grad} flex items-center justify-center text-2xl shadow-lg`}>
                                        {f.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-2">{f.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ TRENDING PRODUCTS ═══════════════ */}
            <section className="relative z-10 py-24 px-6" style={{ background: 'linear-gradient(180deg, rgba(15,12,41,0.92) 0%, rgba(15,12,41,0.88) 100%)' }}>
                <div className="container mx-auto max-w-6xl">
                    <Reveal>
                        <div className="text-center mb-14">
                            <span className="text-sm text-pink-400 font-bold uppercase tracking-widest mb-3 block">Popular Now</span>
                            <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Space Grotesk' }}>
                                Trending <span className="gradient-text">Products</span>
                            </h2>
                        </div>
                    </Reveal>
                    {loading ? (
                        <div className="flex justify-center"><div className="spinner"></div></div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                {displayProducts.map((p, i) => (
                                    <Reveal key={p.id || i} delay={i * 100}>
                                        <Link to={`/product/${p.id}`}>
                                            <div className="card group cursor-pointer">
                                                <div className="aspect-square rounded-2xl mb-4 overflow-hidden">
                                                    <img src={p.image_url || p.image} alt={p.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                                                </div>
                                                <span className="inline-block px-3 py-1 bg-gradient-to-r from-pink-500 to-orange-500 text-white text-xs font-bold rounded-full mb-3">{p.category}</span>
                                                <h3 className="text-lg font-bold text-white mb-2 group-hover:text-pink-400 transition-colors">{p.name}</h3>
                                                <p className="text-gray-400 text-sm mb-3 line-clamp-2">{p.description || "Premium quality"}</p>
                                                <div className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">${p.price}</div>
                                            </div>
                                        </Link>
                                    </Reveal>
                                ))}
                            </div>
                            <Reveal delay={400}>
                                <div className="text-center mt-12">
                                    <Link to="/products">
                                        <button className="group relative px-12 py-4 rounded-full font-bold text-white overflow-hidden">
                                            <span className="absolute inset-0 rounded-full bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500 p-[2px]">
                                                <span className="absolute inset-[2px] rounded-full bg-[#0f0c29]"></span>
                                            </span>
                                            <span className="absolute inset-[2px] rounded-full bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                                            <span className="relative z-10 flex items-center gap-2 text-base">
                                                View All Products
                                                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </span>
                                        </button>
                                    </Link>
                                </div>
                            </Reveal>
                        </>
                    )}
                </div>
            </section>

            {/* ═══════════════ TESTIMONIALS ═══════════════ */}
            <section className="relative z-10 py-24 px-6" style={{ background: 'linear-gradient(180deg, rgba(15,12,41,0.88) 0%, rgba(15,12,41,0.92) 100%)' }}>
                <div className="container mx-auto max-w-6xl">
                    <Reveal>
                        <div className="text-center mb-14">
                            <span className="text-sm text-green-400 font-bold uppercase tracking-widest mb-3 block">Testimonials</span>
                            <h2 className="text-4xl md:text-5xl font-black text-white" style={{ fontFamily: 'Space Grotesk' }}>
                                Loved by <span className="gradient-text">Thousands</span>
                            </h2>
                        </div>
                    </Reveal>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: 'Sarah M.', role: 'Buyer', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop', text: '"NearKart changed how I shop. Fresh produce from my neighborhood delivered in hours!"', stars: 5 },
                            { name: 'James K.', role: 'Seller', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop', text: '"My sales tripled within the first month. The platform is incredibly easy to use."', stars: 5 },
                            { name: 'Priya D.', role: 'Buyer', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop', text: '"I discovered amazing local artisans I never knew existed. Quality is always top-notch."', stars: 5 },
                        ].map((t, i) => (
                            <Reveal key={i} delay={i * 150}>
                                <div className="glass-card group hover:scale-[1.03] transition-transform">
                                    <div className="flex items-center gap-1 mb-4">
                                        {[...Array(t.stars)].map((_, s) => (
                                            <svg key={s} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <p className="text-gray-300 text-sm leading-relaxed mb-6 italic">{t.text}</p>
                                    <div className="flex items-center gap-3">
                                        <img src={t.avatar} alt={t.name} className="w-10 h-10 rounded-full object-cover border border-white/20" />
                                        <div>
                                            <div className="text-white font-bold text-sm">{t.name}</div>
                                            <div className="text-gray-500 text-xs">{t.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════ NEWSLETTER ═══════════════ */}
            <section className="relative z-10 py-20 px-6" style={{ background: 'linear-gradient(180deg, rgba(15,12,41,0.92) 0%, rgba(15,12,41,0.9) 100%)' }}>
                <Reveal>
                    <div className="container mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl md:text-4xl font-black text-white mb-4" style={{ fontFamily: 'Space Grotesk' }}>
                            Stay in the <span className="gradient-text">Loop</span>
                        </h2>
                        <p className="text-gray-400 mb-8">Get weekly picks, exclusive deals, and stories from local sellers.</p>
                        <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                            <input type="email" placeholder="Enter your email" className="input-field flex-1 text-center sm:text-left" />
                            <button className="btn-primary px-8 py-4 text-sm font-bold whitespace-nowrap">Subscribe ✨</button>
                        </div>
                        <p className="text-gray-600 text-xs mt-4">No spam. Unsubscribe anytime.</p>
                    </div>
                </Reveal>
            </section>

            {/* ═══════════════ CTA ═══════════════ */}
            <section className="relative z-10 py-24 px-6" style={{ background: 'linear-gradient(180deg, rgba(15,12,41,0.9) 0%, rgba(15,12,41,0.95) 100%)' }}>
                <Reveal>
                    <div className="container mx-auto max-w-4xl">
                        <div className="relative rounded-[2.5rem] overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20"></div>
                            <div className="absolute inset-0 backdrop-blur-3xl"></div>
                            <div className="absolute inset-[1px] rounded-[2.5rem] bg-gradient-to-br from-white/10 to-white/5 border border-white/15"></div>
                            <div className="relative text-center p-14">
                                <h2 className="text-4xl md:text-5xl font-black mb-5 gradient-text" style={{ fontFamily: 'Space Grotesk' }}>Start Selling Today</h2>
                                <p className="text-lg text-gray-300 mb-10 max-w-lg mx-auto">Join thousands of entrepreneurs growing their business on NearKart</p>
                                <div className="flex flex-wrap gap-4 justify-center">
                                    <Link to="/register">
                                        <button className="group relative px-14 py-5 rounded-full font-bold text-white overflow-hidden shadow-2xl shadow-pink-500/20 hover:shadow-pink-500/40 transition-shadow">
                                            <span className="absolute inset-0 bg-gradient-to-r from-pink-500 via-orange-500 to-yellow-500"></span>
                                            <span className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 opacity-0 group-hover:opacity-100 transition-opacity duration-700"></span>
                                            <span className="relative z-10 flex items-center gap-2 text-lg">
                                                Get Started Free
                                                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                </svg>
                                            </span>
                                        </button>
                                    </Link>
                                    <Link to="/about">
                                        <button className="px-10 py-5 rounded-full font-bold text-white/70 hover:text-white border border-white/10 hover:border-white/30 transition-all duration-300 text-lg">
                                            Learn More
                                        </button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* ═══════════════ FOOTER ═══════════════ */}
            <footer className="relative z-10 border-t border-white/10" style={{ background: 'rgba(8,6,25,0.98)' }}>
                <div className="container mx-auto px-6 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                        <div className="space-y-4">
                            <Link to="/" className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 flex items-center justify-center">
                                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <span className="text-2xl font-black gradient-text" style={{ fontFamily: 'Space Grotesk' }}>NearKart</span>
                            </Link>
                            <p className="text-gray-500 text-sm leading-relaxed">Your neighborhood marketplace. Connect with local sellers and discover unique products.</p>
                            <div className="flex gap-3">
                                {['Twitter', 'GitHub', 'Instagram'].map((s, i) => (
                                    <a key={i} href="#" className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 text-xs font-bold hover:bg-gradient-to-r hover:from-pink-500 hover:to-orange-500 hover:text-white hover:border-transparent transition-all duration-300">
                                        {s[0]}
                                    </a>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-5">Quick Links</h4>
                            <ul className="space-y-3">
                                {[{ l: 'Home', t: '/' }, { l: 'Products', t: '/products' }, { l: 'About', t: '/about' }, { l: 'Contact', t: '/contact' }].map(lnk => (
                                    <li key={lnk.t}><Link to={lnk.t} className="text-gray-500 hover:text-pink-400 transition-colors text-sm">{lnk.l}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-5">Categories</h4>
                            <ul className="space-y-3">
                                {['Electronics', 'Fashion', 'Home & Decor', 'Sports', 'Books'].map(c => (
                                    <li key={c}><Link to="/products" className="text-gray-500 hover:text-cyan-400 transition-colors text-sm">{c}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-white font-bold mb-5">Get in Touch</h4>
                            <ul className="space-y-3">
                                <li className="text-gray-500 text-sm flex items-center gap-2">📧 support@nearkart.com</li>
                                <li className="text-gray-500 text-sm flex items-center gap-2">📍 Serving communities worldwide</li>
                                <li className="text-gray-500 text-sm flex items-center gap-2">🕐 24/7 Customer Support</li>
                            </ul>
                        </div>
                    </div>
                    <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-600 text-sm">&copy; 2026 NearKart. All rights reserved.</p>
                        <div className="flex gap-6">
                            {['Privacy', 'Terms', 'Cookies'].map(l => (
                                <a key={l} href="#" className="text-gray-600 hover:text-gray-400 text-sm transition-colors">{l}</a>
                            ))}
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Home;
