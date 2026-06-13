import React from 'react';
import useScrollAnimation from '../hooks/useScrollAnimation';
import '../index.css'; // Ensure CSS with animation classes is available

const FadeInSection = ({ children, delay = '0s' }) => {
    const [ref, isVisible] = useScrollAnimation();

    return (
        <div
            ref={ref}
            className={`fade-in-section ${isVisible ? 'is-visible' : ''}`}
            style={{ transitionDelay: delay }}
        >
            {children}
        </div>
    );
};

export default FadeInSection;
