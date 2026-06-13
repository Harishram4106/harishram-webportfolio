import React from 'react';
import './Experience.css';

const Experience = () => {
    const experiences = [
        {
            company: "Flex (Flextronics Technologies India Pvt. Ltd.)",
            role: "Student Intern — GBS IT Team",
            duration: "Apr 2026 - May 2026 · 2 mos",
            location: "On-site",
            description: [
                "Built an Automated Email Responder that analyzes incoming emails and generates context-aware draft replies.",
                "Developed a Prompt Security Filter to detect and block unsafe, malicious, or policy-violating prompts before they reach an LLM.",
                "Implemented an LLM Classifier with Retrieval-Augmented Generation (RAG) to improve classification accuracy and contextual understanding.",
                "Built an AI-driven Invoice Data Extractor to extract and structure information from invoice documents.",
                "Strengthened practical experience with LLMs, Prompt Engineering, RAG, AI Security, Intelligent Automation, and Applied Machine Learning."
            ],
            tags: ["Python", "Artificial Intelligence (AI)"],
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
            )
        },
        {
            company: "Skilleareum Incorporation, USA",
            role: "Agentic AI & Gamification Intern",
            duration: "Nov 2025 - Dec 2025",
            location: "Remote",
            description: [
                "Applied AI concepts to solve real-world problems in a decentralized ecosystem, collaborating on hands-on projects that enhanced technical execution while sharpening skills in Agentic AI and gamification."
            ],
            tags: [],
            icon: (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
            )
        }
    ];

    return (
        <section id="experience" className="experience-section container">
            <h2 className="section-title">
                Work <span className="highlight-purple-blue">Experience</span>
            </h2>
            <p className="section-subtitle">
                A journey through my professional career, building impactful digital solutions.
            </p>

            <div className="timeline">
                <div className="timeline-line"></div>

                {experiences.map((exp, index) => (
                    <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                        <div className="timeline-dot"></div>
                        <div className="experience-card">
                            <div className="card-header">
                                <div className="company-icon">
                                    {exp.icon}
                                </div>
                                <div className="role-info">
                                    <h3 className="role-title">{exp.role}</h3>
                                    <p className="company-name">{exp.company}</p>
                                </div>
                                <div className="duration-pill">{exp.duration}</div>
                            </div>

                            {exp.location && (
                                <div className="location-badge">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                    <span>{exp.location}</span>
                                </div>
                            )}

                            <ul className="achievements-list">
                                {exp.description.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>

                            {exp.tags.length > 0 && (
                                <div className="experience-tags">
                                    {exp.tags.map((tag, i) => (
                                        <span key={i} className="experience-tag">{tag}</span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
