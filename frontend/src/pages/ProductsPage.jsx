import React, { useState, useEffect } from 'react';
import { Filter } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import './ProductsPage.css';

const ProductsPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeCategory, setActiveCategory] = useState('All');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/products`);
                const data = await response.json();
                setProducts(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching products:', error);
                setLoading(false);
            }
        };
        fetchProducts();
    }, []);

    const categories = ['All', ...new Set(products.map(p => p.category))];

    const filteredProducts = activeCategory === 'All'
        ? products
        : products.filter(p => p.category === activeCategory);

    if (loading) return <div className="page-loader">Loading products...</div>;

    return (
        <div className="products-page container section">
            <div className="products-header">
                <h1 className="heading-lg">Our Collection</h1>
                <p className="text-muted">Discover our full range of premium products.</p>
            </div>

            <div className="products-layout">
                {/* Sidebar Filters */}
                <aside className="products-sidebar">
                    <div className="sidebar-header">
                        <h3><Filter size={18} /> Filters</h3>
                    </div>
                    <div className="filter-group">
                        <h4>Categories</h4>
                        <ul className="category-list">
                            {categories.map(category => (
                                <li key={category}>
                                    <button
                                        className={`category-btn ${activeCategory === category ? 'active' : ''}`}
                                        onClick={() => setActiveCategory(category)}
                                    >
                                        {category}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </aside>

                {/* Product Grid */}
                <div className="products-main">
                    <div className="products-grid-view">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                    {filteredProducts.length === 0 && (
                        <div className="no-products">
                            <p>No products found in this category.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductsPage;
