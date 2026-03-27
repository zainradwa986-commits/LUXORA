import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Star, Shield, Truck, RefreshCw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import Button from '../components/Button';
import ScrollReveal from '../components/ScrollReveal';
import './HomePage.css';

const HomePage = () => {
    const [featuredProducts, setFeaturedProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/products`);
                const data = await response.json();
                setFeaturedProducts(data.filter(p => p.featured).slice(0, 4));
                setLoading(false);
            } catch (error) {
                console.error('Error fetching products:', error);
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero-section">
                <div className="container hero-container">
                    <ScrollReveal animation="animate-slide-right">
                        <div className="hero-content">
                            <h1 className="heading-lg">Discover True Elegance</h1>
                            <p className="hero-description text-muted">
                                Curated premium products designed to elevate your lifestyle. Experience the perfect blend of modern aesthetics and uncompromising quality.
                            </p>
                            <div className="hero-actions">
                                <Button variant="accent" onClick={() => navigate('/products')}>Shop Now</Button>
                                <Button variant="secondary" onClick={() => navigate('/about')}>Our Story</Button>
                            </div>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal animation="animate-fade-in" delay="delay-300">
                        <div className="hero-image-wrapper">
                            <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200" alt="Luxury Living" className="hero-image animate-float" />
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section base-bg bg-secondary">
                <div className="container features-container">
                    <ScrollReveal delay="delay-100">
                        <div className="feature-item">
                            <div className="feature-icon"><Truck size={24} /></div>
                            <h3>Free Shipping</h3>
                            <p className="text-muted">On all orders over $150</p>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay="delay-200">
                        <div className="feature-item">
                            <div className="feature-icon"><Shield size={24} /></div>
                            <h3>Secure Payment</h3>
                            <p className="text-muted">100% secure checkout</p>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay="delay-300">
                        <div className="feature-item">
                            <div className="feature-icon"><RefreshCw size={24} /></div>
                            <h3>Easy Returns</h3>
                            <p className="text-muted">30-day return policy</p>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Featured Products */}
            <section className="section container">
                <ScrollReveal animation="animate-slide-right">
                    <div className="section-header">
                        <h2 className="heading-md">Featured Collection</h2>
                        <Link to="/products" className="view-all-link">View All Products <ArrowRight size={16} /></Link>
                    </div>
                </ScrollReveal>

                {loading ? (
                    <div className="loading-spinner">Loading...</div>
                ) : (
                    <div className="products-grid">
                        {featuredProducts.map((product, idx) => (
                            <ScrollReveal key={product.id} delay={`delay-${(idx % 4 + 1) * 100}`}>
                                <ProductCard product={product} />
                            </ScrollReveal>
                        ))}
                    </div>
                )}
            </section>

            {/* Testimonials */}
            <section className="testimonials-section section " style={{ backgroundColor: 'var(--bg-secondary)' }}>
                <div className="container">
                    <ScrollReveal>
                        <h2 className="heading-md text-center">What Our Customers Say</h2>
                    </ScrollReveal>
                    <div className="testimonials-grid">
                        <ScrollReveal delay="delay-200">
                            <div className="testimonial-card">
                                <div className="stars">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--accent-color)" color="var(--accent-color)" />)}
                                </div>
                                <p className="testimonial-text">"Absolutely love the quality of their products. The attention to detail is unmatched, and shipping was incredibly fast."</p>
                                <p className="testimonial-author">- Sarah M.</p>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay="delay-400">
                            <div className="testimonial-card">
                                <div className="stars">
                                    {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="var(--accent-color)" color="var(--accent-color)" />)}
                                </div>
                                <p className="testimonial-text">"The minimalist watch I bought here is my new daily driver. I get compliments on it everywhere I go."</p>
                                <p className="testimonial-author">- James R.</p>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HomePage;
