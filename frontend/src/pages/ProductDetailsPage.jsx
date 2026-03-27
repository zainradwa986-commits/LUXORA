import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import './ProductDetailsPage.css';

const ProductDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { addToCart } = useCart();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/products/${id}`);
                if (!response.ok) throw new Error('Product not found');
                const data = await response.json();
                setProduct(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching product:', error);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    if (loading) return <div className="page-loader">Loading details...</div>;
    if (!product) return <div className="page-loader">Product not found. <Button onClick={() => navigate('/products')}>Go Back</Button></div>;

    const handleQuantityChange = (type) => {
        if (type === 'dec' && quantity > 1) setQuantity(quantity - 1);
        if (type === 'inc') setQuantity(quantity + 1);
    };

    const handleAddToCart = () => {
        addToCart(product, quantity);
        // Optional: add a toast notification here
    };

    return (
        <div className="product-details-page container section">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={20} /> Back to products
            </button>

            <div className="details-layout">
                <div className="details-image-wrapper">
                    <img src={product.image} alt={product.name} className="details-image animate-fade-in" />
                </div>

                <div className="details-info animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <span className="details-category">{product.category}</span>
                    <h1 className="heading-md">{product.name}</h1>
                    <p className="details-price">${Number(product.price).toFixed(2)}</p>

                    <div className="details-description">
                        <p>{product.description}</p>
                    </div>

                    <div className="details-actions">
                        <div className="quantity-selector">
                            <button onClick={() => handleQuantityChange('dec')}><Minus size={18} /></button>
                            <input type="number" value={quantity} readOnly />
                            <button onClick={() => handleQuantityChange('inc')}><Plus size={18} /></button>
                        </div>

                        <Button variant="accent" onClick={handleAddToCart} className="add-cart-large-btn">
                            <ShoppingBag size={20} /> Add to Cart
                        </Button>
                    </div>

                    <div className="details-extra text-muted">
                        <p>✓ Free shipping on orders over $150</p>
                        <p>✓ 30-day money-back guarantee</p>
                        <p>✓ Secure checkout</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailsPage;
