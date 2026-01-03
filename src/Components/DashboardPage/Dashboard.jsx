import React from "react";
import { useNavigate } from "react-router-dom";
import ReviewsSection from "../ReviewsSection/ReviewsSection";

const Card = ({ badge, title, tooltip, description, footerItems, onClick }) => (
  <div
    className="card"
    onClick={onClick}
    style={{ cursor: onClick ? "pointer" : "default" }}
  >
    {badge && Array.isArray(badge)
      ? badge.map((b, i) => (
          <span key={i} className={`badge ${b.toLowerCase()}`}>
            {b}
          </span>
        ))
      : badge && <span className={`badge ${badge.toLowerCase()}`}>{badge}</span>}
    <h2 className="tooltip-wrapper">
      {title}
      <span className="tooltip-text">{tooltip}</span>
    </h2>
    <p>{description}</p>
    <div className="card-footer">
      {footerItems.map(({ text, tooltip }, i) => (
        <span key={i} className="tooltip-wrapper">
          {text}
          <span className="tooltip-text">{tooltip}</span>
        </span>
      ))}
    </div>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();

  const cards = [
    {
      badge: "NEW",
      title: "Intro to SQL",
      tooltip: "Learn to query databases efficiently",
      description:
        "Craft fast, efficient backends with Node.js, the go-to runtime for modern developers.",
      footerItems: [
        { text: "43 lessons", tooltip: "Includes hands-on SQL labs" },
        { text: "Intermediate", tooltip: "Requires basic DB knowledge" },
        { text: "82 min", tooltip: "Approximate time to complete" },
      ],
      slug: "intro-to-sql",
    },

    {
      badge: "NEW",
      title: "Learn React",
      tooltip: "Master building UIs with React",
      description: "Build full-stack apps with the world’s most popular framework: Next.js.",
      footerItems: [
        { text: "27 lessons", tooltip: "Step-by-step React tutorials" },
        { text: "Intermediate", tooltip: "JS experience required" },
        { text: "2 hrs", tooltip: "Includes projects" },
      ],
    },
    {
      badge: "NEW",
      title: "Learn TypeScript",
      tooltip: "Typed JavaScript for large apps",
      description: "Build efficient, data-driven applications using SQL, the essential DB language.",
      footerItems: [
        { text: "26 lessons", tooltip: "Covers syntax, interfaces, etc." },
        { text: "Beginner", tooltip: "No experience needed" },
        { text: "78 min", tooltip: "Watch and practice" },
      ],
    },
    {
      badge: ["PRO", "HOT"],
      title: "The AI Engineer Path",
      tooltip: "Build apps with AI tools",
      description: "Build AI-powered apps—essential skills for 2025 and beyond.",
      footerItems: [
        { text: "8 modules", tooltip: "Multiple chapters inside" },
        { text: "Intermediate", tooltip: "ML knowledge useful" },
        { text: "8.2 hrs", tooltip: "Deep dive into AI" },
      ],
    },
    {
      badge: "NEW",
      title: "Intro to Vite",
      tooltip: "Modern frontend build tool",
      description: "Learn the lightning-fast Vite build tool and optimize your dev experience.",
      footerItems: [
        { text: "17 lessons", tooltip: "JS build and config" },
        { text: "Intermediate", tooltip: "Prior JS knowledge required" },
        { text: "39 min", tooltip: "Short and efficient" },
      ],
    },
    {
      title: "Advanced JavaScript",
      tooltip: "Deepen your JS skills",
      description: "Create modern UIs with React, the most popular frontend library.",
      footerItems: [
        { text: "35 lessons", tooltip: "Advanced JS techniques" },
        { text: "Intermediate", tooltip: "Closures, Promises, etc." },
        { text: "2.5 hrs", tooltip: "Complete runtime" },
      ],
    },
    {
      title: "Master Tailwind CSS",
      tooltip: "Utility-first styling",
      description: "Style your websites with utility-first CSS using Tailwind. Build fast and responsive layouts.",
      footerItems: [
        { text: "22 lessons", tooltip: "Layout, spacing, design" },
        { text: "Beginner", tooltip: "Perfect for starters" },
        { text: "1.5 hrs", tooltip: "Complete course time" },
      ],
    },
    {
      title: "TypeScript for Beginners",
      tooltip: "Intro to typed JS",
      description: "Enhance your JavaScript codebase with strong typing using TypeScript.",
      footerItems: [
        { text: "20 lessons", tooltip: "Fundamentals + exercises" },
        { text: "Beginner", tooltip: "No prior TS knowledge" },
        { text: "1 hr", tooltip: "Watch anytime" },
      ],
    },
    // ... add other cards similarly
  ];

  return (
    <>
      <main className="main-content">
        <h1>Popular Languages</h1>
        <div className="card-grid">
          {cards.map((card, index) => (
            <Card
              key={index}
              {...card}
              onClick={() => navigate(`/playground/${card.slug}`)}
            />
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <a href="/languages" className="btn btn-primary" style={{ textDecoration: "none" }}>
            See All Languages
          </a>
        </div>
      </main>
      <ReviewsSection />
    </>
  );
};

export default Dashboard;
