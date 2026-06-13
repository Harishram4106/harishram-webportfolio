import React from 'react';
import './Skills.css';

const Skills = () => {
    const skills = [
        {
            title: "Python Developer",
            desc: "Scripting & Automation",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 19c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8z"></path>
                    <path d="M12 7v5l4 2"></path>
                </svg>
            )
        },
        {
            title: "AIML Engineer",
            desc: "Artificial Intelligence & ML",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2a10 10 0 1 0 10 10H12V2z"></path>
                    <path d="M12 12L2.3 8.4"></path>
                    <path d="M12 12l6.8-7.9"></path>
                </svg>
            )
        },
        {
            title: "Full Stack Developer",
            desc: "End-to-end Web Solutions",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                </svg>
            )
        },
        {
            title: "Java Developer",
            desc: "Enterprise Applications",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 8h1a4 4 0 0 1 0 8h-1"></path>
                    <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path>
                    <line x1="6" y1="1" x2="6" y2="4"></line>
                    <line x1="10" y1="1" x2="10" y2="4"></line>
                    <line x1="14" y1="1" x2="14" y2="4"></line>
                </svg>
            )
        },
        {
            title: "DSA Expert",
            desc: "Algorithms & Logic",
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
                    <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
                    <line x1="6" y1="6" x2="6.01" y2="6"></line>
                    <line x1="6" y1="18" x2="6.01" y2="18"></line>
                </svg>
            )
        }
    ];

    return (
        <section id="skills" className="skills-section container">
            <h2 className="section-title">
                My <span className="highlight-blue-purple">Skills</span>
            </h2>
            <p className="section-subtitle">
                A diverse skill set that allows me to tackle projects from concept to deployment.
            </p>

            <div className="skills-container">
                {skills.map((skill, index) => (
                    <div key={index} className="skill-card">
                        <div className="skill-icon-box">
                            {skill.icon}
                        </div>
                        <div className="skill-info">
                            <h3 className="skill-title">{skill.title}</h3>
                            <p className="skill-desc">{skill.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Skills;
