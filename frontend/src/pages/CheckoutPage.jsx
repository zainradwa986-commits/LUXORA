import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import './CheckoutPage.css';

const CheckoutPage = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        customerAddress: '',
        customerPhone: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    // Redirect if cart is empty
    if (cartItems.length === 0 && !isSubmitting) {
        navigate('/cart');
        return null;
    }

    const tax = cartTotal * 0.08;
    const shipping = cartTotal > 150 ? 0 : 15;
    const finalTotal = cartTotal + tax + shipping;

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            const orderPayload = {
                ...formData,
                cartItems: cartItems.map(item => ({
                    id: item.id,
                    quantity: item.quantity,
                    price: item.price
                })),
                totalPrice: finalTotal
            };

            const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/orders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(orderPayload)
            });

            if (!response.ok) {
                throw new Error('Failed to place order. Please try again.');
            }

            // Success
            clearCart();
            alert('Order placed successfully! Thank you for shopping with LUXORA.');
            navigate('/');

        } catch (err) {
            setError(err.message);
            setIsSubmitting(false);
        }
    };

    return (
        <div className="checkout-page container section">
            <h1 className="heading-ld mb-8 text-center">Checkout</h1>

            {error && <div className="error-message">{error}</div>}

            <div className="checkout-layout">
                <div className="checkout-form-container">
                    <h2 className="heading-sm mb-4">Shipping Information</h2>
                    <form onSubmit={handleSubmit} className="checkout-form">
                        <div className="form-group">
                            <label htmlFor="customerName">Full Name</label>
                            <input
                                type="text"
                                id="customerName"
                                name="customerName"
                                value={formData.customerName}
                                onChange={handleChange}
                                required
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="customerEmail">Email Address</label>
                            <input
                                type="email"
                                id="customerEmail"
                                name="customerEmail"
                                value={formData.customerEmail}
                                onChange={handleChange}
                                required
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="customerPhone">Phone Number</label>
                            <input
                                type="tel"
                                id="customerPhone"
                                name="customerPhone"
                                value={formData.customerPhone}
                                onChange={handleChange}
                                required
                                placeholder="+1 (555) 000-0000"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="customerAddress">Delivery Address</label>
                            <textarea
                                id="customerAddress"
                                name="customerAddress"
                                value={formData.customerAddress}
                                onChange={handleChange}
                                required
                                placeholder="123 Luxury Ave, Apt 4B, New York, NY 10001"
                                rows="3"
                            />
                        </div>

                        <Button
                            type="submit"
                            variant="primary"
                            className="btn-block place-order-btn mt-4"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Processing...' : `Place Order • $${finalTotal.toFixed(2)}`}
                        </Button>
                    </form>
                </div>

                <div className="checkout-summary animate-fade-in" style={{ animationDelay: '0.1s' }}>
                    <h2 className="heading-sm mb-4">Order Summary</h2>
                    <div className="checkout-items">
                        {cartItems.map(item => (
                            <div key={item.id} className="checkout-item">
                                <div className="checkout-item-info">
                                    <span className="checkout-item-qty">{item.quantity}x</span>
                                    <span className="checkout-item-name">{item.name}</span>
                                </div>
                                <span className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                    </div>

                    <div className="checkout-totals">
                        <div className="checkout-row">
                            <span className="text-muted">Subtotal</span>
                            <span>${cartTotal.toFixed(2)}</span>
                        </div>
                        <div className="checkout-row">
                            <span className="text-muted">Shipping</span>
                            <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
                        </div>
                        <div className="checkout-row">
                            <span className="text-muted">Tax (8%)</span>
                            <span>${tax.toFixed(2)}</span>
                        </div>
                        <div className="checkout-total-row">
                            <span>Total</span>
                            <span className="total-amount">${finalTotal.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CheckoutPage;
