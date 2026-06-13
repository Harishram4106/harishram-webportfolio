import React from 'react';
import './Header.css';

const Header = () => {
    return (
        <header className="header-container">
            <div className="header-pill">
                <div className="logo-section">
                    <div className="logo-icon">HB</div>
                    <span className="logo-text">Harishram Balamurugan</span>
                </div>

                <nav className="nav-links">
                    <a href="#work">Work</a>
                    <a href="#skills">Skills</a>
                    <a href="#experience">Experience</a>
                </nav>

                <a href="#contact" className="contact-btn">Contact me</a>
            </div>
        </header>
    );
};

export default Header;
