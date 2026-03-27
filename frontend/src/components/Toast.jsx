import React from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle } from 'lucide-react';
import './Toast.css';

const Toast = () => {
    const { toastMessage } = useCart();

    if (!toastMessage) return null;

    return (
        <div className="toast-container animate-fade-in">
            <div className="toast-content">
                <CheckCircle size={20} className="toast-icon" />
                <span>{toastMessage}</span>
            </div>
        </div>
    );
};

export default Toast;
