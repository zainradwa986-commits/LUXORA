import React from 'react';
import ScrollReveal from '../components/ScrollReveal';
import './AboutPage.css';

const AboutPage = () => {
    return (
        <div className="about-page">
            <div className="about-hero base-hero-bg">
                <div className="container">
                    <ScrollReveal animation="animate-slide-right">
                        <h1 className="heading-ld text-center text-white" style={{ color: 'white', fontSize: '4rem' }}>Our Story</h1>
                    </ScrollReveal>
                </div>
            </div>

            <div className="container section about-content">
                <div className="about-grid">
                    <ScrollReveal delay="delay-100">
                        <div className="about-text">
                            <h2 className="heading-md">A Vision for Everyday Elegance</h2>
                            <p className="text-muted mb-4">
                                Founded in 2024, LUXORA Store was born from a simple idea: that premium quality and beautiful design should be accessible to everyone who appreciates the finer things in life.
                            </p>
                            <p className="text-muted">
                                We travel the world to source the highest quality materials and partner with master craftsmen. Our curated collection represents a carefully selected range of products that blend seamlessly into modern, elevated lifestyles.
                            </p>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay="delay-300">
                        <div className="about-image">
                            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800" alt="LUXORA Office" />
                        </div>
                    </ScrollReveal>
                </div>

                <div className="about-grid reverse mt-8">
                    <ScrollReveal delay="delay-200">
                        <div className="about-text">
                            <h2 className="heading-md">Our Mission</h2>
                            <p className="text-muted mb-4">
                                To inspire confidence and elevate daily routines through meticulously crafted products. We believe that surrounding yourself with well-designed items profoundly impacts your wellbeing and productivity.
                            </p>
                            <p className="text-muted">
                                Sustainability and ethical production are at the core of everything we do. We're committed to reducing our footprint while continuously improving the quality of our offerings.
                            </p>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay="delay-400">
                        <div className="about-image">
                            <img src="https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&q=80&w=800" alt="LUXORA Team" />
                        </div>
                    </ScrollReveal>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;
