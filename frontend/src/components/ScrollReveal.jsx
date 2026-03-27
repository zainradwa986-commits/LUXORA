import React, { useRef, useEffect, useState } from 'react';

const ScrollReveal = ({ children, animation = 'animate-fade-in', delay = '', className = '' }) => {
    const [isVisible, setIsVisible] = useState(false);
    const domRef = useRef();

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting) {
                setIsVisible(true);
                if (domRef.current) observer.unobserve(domRef.current);
            }
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

        if (domRef.current) {
            observer.observe(domRef.current);
        }

        return () => {
            if (domRef.current) observer.unobserve(domRef.current);
        };
    }, []);

    return (
        <div
            ref={domRef}
            className={`${className} ${isVisible ? `${animation} ${delay}` : ''}`}
            style={{
                opacity: isVisible ? 1 : 0,
                transition: 'opacity 0.4s ease-out',
                width: '100%',
                height: '100%'
            }}
        >
            {children}
        </div>
    );
};

export default ScrollReveal;
