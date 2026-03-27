import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Minus, Plus, ArrowRight, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import './CartPage.css';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQuantity, cartTotal, itemCount } = useCart();
    const navigate = useNavigate();

    if (cartItems.length === 0) {
        return (
            <div className="cart-page-empty container section">
                <div className="empty-state">
                    <ShoppingBag size={64} color="var(--border-light)" />
                    <h2>Your cart is empty</h2>
                    <p className="text-muted">Looks like you haven't added anything to your cart yet.</p>
                    <Button onClick={() => navigate('/products')} className="shop-now-btn">
                        Continue Shopping
                    </Button>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-page container section">
            <h1 className="heading-ld mb-8">Shopping Cart ({itemCount} items)</h1>

            <div className="cart-layout">
                <div className="cart-items">
                    <div className="cart-header">
                        <span>Product</span>
                        <span>Quantity</span>
                        <span>Total</span>
                    </div>

                    <div className="cart-list">
                        {cartItems.map((item) => (
                            <div key={item.id} className="cart-item animate-fade-in">
                                <div className="cart-item-product">
                                    <img src={item.image} alt={item.name} />
                                    <div>
                                        <Link to={`/products/${item.id}`}><h3>{item.name}</h3></Link>
                                        <p className="text-muted">${Number(item.price).toFixed(2)}</p>
                                    </div>
                                </div>

                                <div className="cart-item-quantity">
                                    <div className="quantity-selector">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}><Minus size={16} /></button>
                                        <input type="number" value={item.quantity} readOnly />
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}><Plus size={16} /></button>
                                    </div>
                                </div>

                                <div className="cart-item-total">
                                    <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="cart-summary animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <h3>Order Summary</h3>
                    <div className="summary-row">
                        <span>Subtotal</span>
                        <span>${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping</span>
                        <span>{cartTotal > 150 ? 'Free' : '$15.00'}</span>
                    </div>
                    <div className="summary-row">
                        <span>Tax</span>
                        <span>${(cartTotal * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="summary-total">
                        <span>Total</span>
                        <span>${(cartTotal + (cartTotal > 150 ? 0 : 15) + (cartTotal * 0.08)).toFixed(2)}</span>
                    </div>

                    <Button variant="primary" className="btn-block checkout-btn" onClick={() => navigate('/checkout')}>
                        Proceed to Checkout <ArrowRight size={18} />
                    </Button>

                    <p className="summary-note">
                        Taxes and shipping calculated at checkout.
                    </p>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
