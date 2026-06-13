import React from 'react';
import './WhyMe.css';

const WhyMe = () => {
    const reasons = [
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
            ),
            title: "Passionate Developer",
            description: "Passionate about building meaningful and reliable software solutions."
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
            ),
            title: "Computer Science Student",
            description: "Focused on learning, building, and solving real-world problems."
        },
        {
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="2" y1="12" x2="22" y2="12"></line>
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
            ),
            title: "Continuous Learner",
            description: "Driven by curiosity and committed to continuous improvement in technology."
        }
    ];

    return (
        <section className="whyme-section container">
            <h2 className="section-title">
                Why Work <span className="highlight-purple-blue">With Me</span>
            </h2>
            <p className="section-subtitle">
                I bring more than just technical skills to the table. Here's what sets my work apart.
            </p>

            <div className="whyme-grid">
                {reasons.map((reason, index) => (
                    <div key={index} className="reason-card">
                        <div className="icon-wrapper">
                            {reason.icon}
                        </div>
                        <h3 className="reason-title">{reason.title}</h3>
                        <p className="reason-description">{reason.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default WhyMe;
