import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import Button from '../components/Button';
import './ContactPage.css';

const ContactPage = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitted(true);
        }, 1500);
    };

    return (
        <div className="contact-page container section">
            <div className="contact-header text-center mb-8">
                <h1 className="heading-ld" style={{ fontSize: '2.5rem', marginBottom: '16px' }}>Get in Touch</h1>
                <p className="text-muted">Have a question or just want to say hi? We'd love to hear from you.</p>
            </div>

            <div className="contact-layout">
                <div className="contact-info bg-secondary">
                    <h2 className="heading-sm mb-4">Contact Information</h2>
                    <div className="info-items">
                        <div className="info-item">
                            <MapPin size={24} className="info-icon" />
                            <div>
                                <h3>Our Location</h3>
                                <p className="text-muted">123 Luxury Ave, Apt 4B<br />New York, NY 10001, USA</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <Phone size={24} className="info-icon" />
                            <div>
                                <h3>Phone Number</h3>
                                <p className="text-muted">+1 (800) 123-4567<br />Mon-Fri from 8am to 5pm</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <Mail size={24} className="info-icon" />
                            <div>
                                <h3>Email Address</h3>
                                <p className="text-muted">support@luxora.store<br />contact@luxora.store</p>
                            </div>
                        </div>
                        <div className="info-item">
                            <Clock size={24} className="info-icon" />
                            <div>
                                <h3>Operating Hours</h3>
                                <p className="text-muted">Monday - Friday: 9:00 AM - 6:00 PM<br />Weekend: Closed</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="contact-form-container">
                    {submitted ? (
                        <div className="success-state text-center">
                            <h2 className="heading-sm mb-4">Message Sent!</h2>
                            <p className="text-muted mb-4">Thank you for reaching out. We will get back to you within 24 hours.</p>
                            <Button variant="secondary" onClick={() => setSubmitted(false)}>Send Another Message</Button>
                        </div>
                    ) : (
                        <>
                            <h2 className="heading-sm mb-4">Send us a Message</h2>
                            <form onSubmit={handleSubmit} className="contact-form">
                                <div className="form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input type="text" id="name" required placeholder="John Doe" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input type="email" id="email" required placeholder="john@example.com" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input type="text" id="subject" required placeholder="How can we help?" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Message</label>
                                    <textarea id="message" rows="5" required placeholder="Your message here..."></textarea>
                                </div>
                                <Button type="submit" variant="primary" disabled={isSubmitting}>
                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                </Button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ContactPage;
