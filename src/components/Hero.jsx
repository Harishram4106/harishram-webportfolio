import { useState, useEffect } from 'react';
import './Hero.css';

const TypingText = ({ text, delay = 0, className = '' }) => {
    const [displayedText, setDisplayedText] = useState('');

    useEffect(() => {
        let timeout;
        const startTyping = () => {
            let currentIndex = 0;
            const interval = setInterval(() => {
                if (currentIndex <= text.length) {
                    setDisplayedText(text.slice(0, currentIndex));
                    currentIndex++;
                } else {
                    clearInterval(interval);
                }
            }, 100);
            return () => clearInterval(interval);
        };

        timeout = setTimeout(startTyping, delay);
        return () => clearTimeout(timeout);
    }, [text, delay]);

    return <span className={className}>{displayedText}</span>;
};

const Hero = () => {
    return (
        <section className="hero-section">
            <div className="hero-content container">
                <div className="hero-text">
                    <div className="status-badge">
                        <span className="status-dot"></span>
                        Available for new projects
                    </div>

                    <h1 className="hero-title">
                        Building <TypingText text="Digital Solutions" delay={500} className="highlight-cyan" /> for <br />
                        <TypingText text="Real-World Problems" delay={2500} className="highlight-white" />
                    </h1>

                    <p className="hero-description">
                        I design and develop modern applications using current technologies, focusing on performance, usability, and practical results.
                    </p>

                    <div className="hero-actions">
                        <a href="#work" className="btn-primary">
                            See My Work <span className="arrow">→</span>
                        </a>
                        <a href="#contact" className="btn-outline">
                            Get in Touch
                        </a>
                    </div>
                </div>

                <div className="hero-visuals">
                    <div className="visual-container">
                        <div className="code-icon top-left">{'< >'}</div>
                        <div className="stack-icon top-right">
                            <div className="layer"></div>
                            <div className="layer"></div>
                            <div className="layer"></div>
                        </div>

                        <div className="browser-mockup">
                            <div className="browser-header">
                                <div className="dot red"></div>
                                <div className="dot yellow"></div>
                                <div className="dot green"></div>
                            </div>
                            <div className="browser-content">
                                <div className="line line-1"></div>
                                <div className="line line-2"></div>
                                <div className="line line-3"></div>
                            </div>
                        </div>

                        <div className="auth-icon bottom-left">B</div>
                    </div>
                </div>
            </div>

            {/* Background glow effects */}
            <div className="glow glow-1"></div>
            <div className="glow glow-2"></div>
        </section>
    );
};

export default Hero;
