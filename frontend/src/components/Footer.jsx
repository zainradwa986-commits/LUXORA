import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Globe } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-section brand-section">
                    <h2>LUXORA<span className="logo-dot">.</span></h2>
                    <p className="text-muted" style={{ color: '#9ca3af' }}>
                        Elevating your everyday lifestyle with premium, curated products focusing on quality, aesthetics, and modern design.
                    </p>
                    <div className="social-links">
                        <a href="#" aria-label="Website"><Globe size={20} /></a>
                    </div>
                </div>

                <div className="footer-section links-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li><Link to="/products">Shop</Link></li>
                        <li><Link to="/about">Our Story</Link></li>
                        <li><Link to="/contact">Contact Us</Link></li>
                    </ul>
                </div>

                <div className="footer-section links-section">
                    <h3>Customer Service</h3>
                    <ul>
                        <li><Link to="#">FAQ</Link></li>
                        <li><Link to="#">Shipping & Returns</Link></li>
                        <li><Link to="#">Privacy Policy</Link></li>
                        <li><Link to="#">Terms of Service</Link></li>
                    </ul>
                </div>

                <div className="footer-section contact-section">
                    <h3>Contact Us</h3>
                    <ul>
                        <li><MapPin size={18} /> 123 Luxury Ave, NY 10001, USA</li>
                        <li><Phone size={18} /> +1 (800) 123-4567</li>
                        <li><Mail size={18} /> support@luxora.store</li>
                    </ul>
                </div>
            </div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} LUXORA Store. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
