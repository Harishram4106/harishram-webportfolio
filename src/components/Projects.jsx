import React from 'react';
import './Projects.css';

import imgPromptShield from '../assets/project-promptshield.png';
import imgInsightRAG from '../assets/project-insightrag.png';
import imgDHRW from '../assets/project-dhrw.png';
import imgAuthentiQ from '../assets/project-authentiq.png';
import imgHerizon from '../assets/project-herizon.png';
import imgEmailProcessing from '../assets/project-emailprocessing.png';
import imgTrustPay from '../assets/project-trustpay.png';
import imgWaterGuard from '../assets/project-waterguard.png';
import imgCrowdFund from '../assets/project-crowdfund.png';

const projects = [
    {
        title: "PromptShield — AI Security Gateway for LLMs",
        description: "Enterprise-grade prompt inspection gateway with a multi-layer security pipeline: regex PII detection (Aadhaar, PAN, cards), NER via Presidio + spaCy, and Claude-based risk classification producing BLOCK / MASK / ALLOW decisions with audit logging.",
        tags: ["Python", "FastAPI", "Anthropic Claude", "NLP", "AI"],
        image: imgPromptShield,
        link: "https://github.com/Harishram4106/PromptShield-AI-Security-Gateway-for-LLM"
    },
    {
        title: "InsightRAG — AI-Powered Document Q&A System",
        description: "Document Q&A system combining hybrid retrieval (BM25 + semantic search) with reranking and Claude AI for citation-backed answers across PDFs, DOCX, and TXT. Pixel-accurate workspace UI built with React, TypeScript, Tailwind, Zustand, and React Query.",
        tags: ["Python", "RAG", "Anthropic Claude", "AI"],
        image: imgInsightRAG,
        link: "https://github.com/Harishram4106/InsightRAG"
    },
    {
        title: "DHRW — Decentralized Health Record Wallet",
        description: "Decentralized healthcare records platform with Patient and Doctor portals — secure record uploads, access-permission controls, full audit logs, and tiered AI-powered medical report analysis via Shardeum blockchain payments.",
        tags: ["Node.js", "Express.js", "Blockchain", "Web3", "JavaScript"],
        image: imgDHRW,
        link: "https://github.com/Harishram4106/DHRW"
    },
    {
        title: "AuthentiQ — AI-Powered Document Verification Platform",
        description: "AI-powered document verification platform that analyzes uploads to detect fraud and flag suspicious content, anchoring results with blockchain-backed integrity for tamper-proof trust records.",
        tags: ["TypeScript", "Next.js", "Node.js", "AI"],
        image: imgAuthentiQ,
        link: "https://github.com/Harishram4106/AuthentiQ"
    },
    {
        title: "Herizon — Women's Safety Web App",
        description: "Next.js 14 safety app with one-tap and shake-to-trigger SOS alerts, timed check-ins, a secret safe-word trigger, live location sharing via QR code, GPS trip tracking, a community unsafe-zone map, and anonymous incident reporting.",
        tags: ["Next.js", "TypeScript", "Firebase", "React Native"],
        image: imgHerizon,
        link: "https://github.com/Harishram4106/Herizon"
    },
    {
        title: "Intelligent Email Processing and Decision System",
        description: "AI-based email classification, routing, and automation framework using hybrid AI + rule-based logic — classifies intent and priority, applies configurable routing rules, and generates automated responses while keeping humans in the loop for edge cases.",
        tags: ["Python", "FastAPI", "LLM", "Prompt Engineering", "AI"],
        image: imgEmailProcessing,
        link: "https://github.com/Harishram4106/Intelligent-Email-Processing-and-Decision-System"
    },
    {
        title: "TrustPay (ZEROPOINT) — Decentralized Payments Platform",
        description: "Web3 financial platform built at the NXTGEN Hackathon (SRMIST) for managing crypto wallets, payments, subscriptions, and rewards — featuring intent-based transactions, secure PIN validation, expiry handling, emergency transfers, and on-chain audit logging via ethers.js + Hardhat.",
        tags: ["Node.js", "Express.js", "Blockchain", "Web3", "Hardhat"],
        image: imgTrustPay,
        link: "https://github.com/Harishram4106/Trust-Pay"
    },
    {
        title: "WaterGuard IoT Dashboard",
        description: "Real-time monitoring dashboard for industrial water pipelines — live animated pipeline map, leak-detection analytics via Chart.js, dual persistence (local SQLite + Supabase/PostgreSQL), remote valve control, and PDF/CSV reporting.",
        tags: ["Node.js", "JavaScript", "PostgreSQL", "SQLite", "IoT"],
        image: imgWaterGuard,
        link: "https://github.com/Harishram4106/Waterguard"
    },
    {
        title: "CrowdFund — Decentralized Crowdfunding Platform",
        description: "Blockchain-based crowdfunding platform on Ethereum with Web3 wallet integration for on-chain contributions, Firebase authentication, and automated email notifications throughout the campaign lifecycle.",
        tags: ["Web3", "Smart Contracts", "Firebase", "Ethereum", "JavaScript"],
        image: imgCrowdFund,
        link: "https://github.com/Harishram4106/CrowdFund"
    }
];

const Projects = () => {
    return (
        <section id="work" className="projects-section container">
            <h2 className="section-title">
                Featured <span className="highlight-blue">Projects</span>
            </h2>
            <p className="section-subtitle">
                A selection of my recent work that showcases my skills and expertise
                in creating exceptional digital experiences.
            </p>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div key={index} className="project-card image-card">
                        <div
                            className="card-bg"
                            style={{ backgroundImage: `url(${project.image})` }}
                        ></div>
                        <div className="card-overlay">
                            <div className="project-tags">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="tag">{tag}</span>
                                ))}
                            </div>
                            <h3 className="project-title">{project.title}</h3>
                            <p className="project-description">{project.description}</p>
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="project-link"
                            >
                                View Project ↗
                            </a>
                        </div>
                    </div>
                ))}
            </div>

            <div className="view-all-container">
                <a
                    href="https://github.com/Harishram4106?tab=repositories"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline view-all-btn"
                >
                    See more on GitHub ↗
                </a>
            </div>
        </section>
    );
};

export default Projects;
