import React, { useState } from 'react';
import './Certifications.css';

const curatedCerts = [
    { title: "Building Generative AI Applications using Amazon Bedrock", provider: "AWS" },
    { title: "Claude with Amazon Bedrock", provider: "Anthropic" },
    { title: "Claude with Google Vertex AI", provider: "Anthropic" },
    { title: "Model Context Protocol: Advanced Topics", provider: "Anthropic" },
    { title: "Introduction to Model Context Protocol", provider: "Anthropic" },
    { title: "AI Fluency: AI Capabilities & Limitations", provider: "Anthropic" },
    { title: "Introduction to Internet of Things", provider: "NPTEL" },
    { title: "AI-ML Internship (Supported by Google Developers)", provider: "AICTE" },
    { title: "AWS IoT Cloud Engineer Internship", provider: "AICTE" },
    { title: "Introduction to Artificial Intelligence", provider: "IBM" },
    { title: "TCS iON Career Edge: Young Professional Course", provider: "TCS iON" },
    { title: "GenAI-Powered Data Analytics Job Simulation", provider: "Forage" }
];

const additionalCerts = [
    { title: "Software Development Job Simulation", provider: "Forage" },
    { title: "Technology Software Development Job Simulation", provider: "Forage" },
    { title: "US Stock Essentials for Indians", provider: "INDmoney" },
    { title: "Amazon Bedrock Getting Started", provider: "AWS" },
    { title: "Generative AI Learning Plan for Decision Makers", provider: "AWS" },
    { title: "Building a Generative AI-Ready Organization", provider: "AWS" },
    { title: "Introduction to Generative AI — Art of the Possible", provider: "AWS" },
    { title: "Amazon Q Introduction", provider: "AWS" },
    { title: "Planning a Generative AI Project", provider: "AWS" },
    { title: "Claude with Anthropic API", provider: "Anthropic" },
    { title: "Claude Code in Action", provider: "Anthropic" },
    { title: "AI Fluency: Framework & Foundations", provider: "Anthropic" },
    { title: "Introduction to Claude Cowork", provider: "Anthropic" },
    { title: "Claude Code 101", provider: "Anthropic" },
    { title: "Claude AI Fluency for Students", provider: "Anthropic" },
    { title: "Claude 101", provider: "Anthropic" },
    { title: "Future Trading Course", provider: "Zerodha Varsity" },
    { title: "Technical Analysis Course", provider: "Zerodha Varsity" },
    { title: "Stock Market Basics Course", provider: "Zerodha Varsity" },
    { title: "Critical Thinking in the AI Era", provider: "HP LIFE" },
    { title: "Professional Networking for Career Growth", provider: "HP LIFE" },
    { title: "AI for Business Professionals", provider: "HP LIFE" },
    { title: "AWS IoT Device Insights", provider: "AWS" },
    { title: "AWS Kinesis Video Streams", provider: "AWS" },
    { title: "AWS Building IoT SiteWise", provider: "AWS" },
    { title: "AWS IoT SiteWise", provider: "AWS" },
    { title: "AWS IoT Microcontrollers using Raspberry Pi and Greengrass", provider: "AWS" },
    { title: "AWS IoT Device Microcontrollers", provider: "AWS" }
];

const CertCard = ({ cert }) => (
    <div className="cert-card">
        <div className="cert-icon-wrapper">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 15l-2 5l2 2l2 -2l-2 -5"></path><path d="M14 6a2 2 0 1 0 -4 0a2 2 0 0 0 4 0"></path><path d="M8 10h8"></path></svg>
        </div>
        <h3 className="cert-title">{cert.title}</h3>
        <p className="cert-provider">{cert.provider}</p>
    </div>
);

const Certifications = () => {
    const [showAll, setShowAll] = useState(false);

    return (
        <section id="certifications" className="certifications-section container">
            <h2 className="section-title">
                My <span className="highlight-purple-blue">Certifications</span>
            </h2>
            <p className="section-subtitle">
                Professional certifications and credentials that validate my expertise.
            </p>

            <div className="certs-grid">
                {curatedCerts.map((cert, index) => (
                    <CertCard key={`curated-${index}`} cert={cert} />
                ))}
            </div>

            <div
                className={`certs-expanded ${showAll ? 'is-expanded' : ''}`}
            >
                <div className="certs-grid certs-grid-additional">
                    {additionalCerts.map((cert, index) => (
                        <CertCard key={`additional-${index}`} cert={cert} />
                    ))}
                </div>
            </div>

            <div className="certs-toggle-container">
                <button
                    className="btn-outline certs-toggle-btn"
                    onClick={() => setShowAll(!showAll)}
                >
                    {showAll ? 'Show fewer certifications' : `Show all certifications (${curatedCerts.length + additionalCerts.length})`}
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`toggle-chevron ${showAll ? 'rotated' : ''}`}
                    >
                        <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                </button>
            </div>
        </section>
    );
};

export default Certifications;
