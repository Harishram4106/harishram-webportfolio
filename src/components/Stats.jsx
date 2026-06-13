import React from 'react';
import './Stats.css';

const Stats = () => {
    const stats = [
        { title: "Chennai Institute of Technology", subtitle: "Education" },
        { title: "B.E in Computer Science", subtitle: "Degree" },
        { title: "7.84", subtitle: "CGPA" },
        { title: "843 / 3,958", subtitle: "LeetCode Problems Solved · Rating 1,452", link: "https://leetcode.com/u/iam_harish/" }
    ];

    return (
        <section className="stats-section container">
            <div className="stats-grid">
                {stats.map((stat, index) => {
                    const content = (
                        <>
                            <h3 className="stat-title">{stat.title}</h3>
                            <p className="stat-subtitle">{stat.subtitle}</p>
                        </>
                    );

                    return stat.link ? (
                        <a key={index} href={stat.link} target="_blank" rel="noopener noreferrer" className="stat-card stat-card-link">
                            {content}
                        </a>
                    ) : (
                        <div key={index} className="stat-card">
                            {content}
                        </div>
                    );
                })}
            </div>
        </section>
    );
};

export default Stats;
