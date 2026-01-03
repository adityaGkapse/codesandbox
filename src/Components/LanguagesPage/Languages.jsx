import React from "react";
import "./Languages.css"; // Import your CSS if not already globally included

const Languages = () => {
  const cards = [
    {
      badge: "NEW",
      title: "Learn Node.js",
      description:
        "Craft fast, efficient backends with Node.js, the go-to runtime for modern developers.",
      footer: ["43 lessons", "Intermediate", "82 min"],
    },
    {
      badge: "NEW",
      title: "Learn Next.js",
      description:
        "Build full-stack apps with the world’s most popular framework: Next.js.",
      footer: ["27 lessons", "Intermediate", "2 hrs"],
    },
    {
      badge: "NEW",
      title: "Intro to SQL",
      description:
        "Build efficient, data-driven applications using SQL, the essential DB language.",
      footer: ["26 lessons", "Beginner", "78 min"],
    },
    {
      badge: "PRO",
      badge2: "HOT",
      title: "The AI Engineer Path",
      description:
        "Build AI-powered apps—essential skills for 2025 and beyond.",
      footer: ["8 modules", "Intermediate", "8.2 hrs"],
    },
    {
      badge: "NEW",
      title: "Intro to Vite",
      description:
        "Learn the lightning-fast Vite build tool and optimize your dev experience.",
      footer: ["17 lessons", "Intermediate", "39 min"],
    },
    {
      title: "Learn React.js",
      description:
        "Create modern UIs with React, the most popular frontend library.",
      footer: ["35 lessons", "Intermediate", "2.5 hrs"],
    },
    {
      title: "Master Tailwind CSS",
      description:
        "Style your websites with utility-first CSS using Tailwind. Build fast and responsive layouts.",
      footer: ["22 lessons", "Beginner", "1.5 hrs"],
    },
    {
      title: "TypeScript for Beginners",
      description:
        "Enhance your JavaScript codebase with strong typing using TypeScript.",
      footer: ["20 lessons", "Beginner", "1 hr"],
    },
    {
      badge: "NEW",
      title: "Learn Node.js",
      description:
        "Craft fast, efficient backends with Node.js, the go-to runtime for modern developers.",
      footer: ["43 lessons", "Intermediate", "82 min"],
    },
    {
      badge: "NEW",
      title: "Learn Next.js",
      description:
        "Build full-stack apps with the world’s most popular framework: Next.js.",
      footer: ["27 lessons", "Intermediate", "2 hrs"],
    },
    {
      badge: "NEW",
      title: "Intro to SQL",
      description:
        "Build efficient, data-driven applications using SQL, the essential DB language.",
      footer: ["26 lessons", "Beginner", "78 min"],
    },
    {
      badge: "PRO",
      badge2: "HOT",
      title: "The AI Engineer Path",
      description:
        "Build AI-powered apps—essential skills for 2025 and beyond.",
      footer: ["8 modules", "Intermediate", "8.2 hrs"],
    },
    {
      title: "Learn React.js",
      description:
        "Create modern UIs with React, the most popular frontend library.",
      footer: ["35 lessons", "Intermediate", "2.5 hrs"],
    },
    {
      title: "Master Tailwind CSS",
      description:
        "Style your websites with utility-first CSS using Tailwind. Build fast and responsive layouts.",
      footer: ["22 lessons", "Beginner", "1.5 hrs"],
    },
    {
      title: "TypeScript for Beginners",
      description:
        "Enhance your JavaScript codebase with strong typing using TypeScript.",
      footer: ["20 lessons", "Beginner", "1 hr"],
    },
    {
      title: "Learn React.js",
      description:
        "Create modern UIs with React, the most popular frontend library.",
      footer: ["35 lessons", "Intermediate", "2.5 hrs"],
    },
    {
      badge: "NEW",
      title: "Intro to SQL",
      description:
        "Build efficient, data-driven applications using SQL, the essential DB language.",
      footer: ["26 lessons", "Beginner", "78 min"],
    },
    {
      title: "Master Tailwind CSS",
      description:
        "Style your websites with utility-first CSS using Tailwind. Build fast and responsive layouts.",
      footer: ["22 lessons", "Beginner", "1.5 hrs"],
    },
    {
      title: "TypeScript for Beginners",
      description:
        "Enhance your JavaScript codebase with strong typing using TypeScript.",
      footer: ["20 lessons", "Beginner", "1 hr"],
    },
    {
      badge: "NEW",
      title: "Intro to SQL",
      description:
        "Build efficient, data-driven applications using SQL, the essential DB language.",
      footer: ["26 lessons", "Beginner", "78 min"],
    },
  ];

  const LanguageCard = ({ badge, badge2, title, description, footer }) => (
    <div className="card">
      {badge && <span className={`badge ${badge.toLowerCase()}`}>{badge}</span>}
      {badge2 && (
        <span className={`badge ${badge2.toLowerCase()}`}>{badge2}</span>
      )}
      <h2>{title}</h2>
      <p>{description}</p>
      <div className="card-footer">
        {footer.map((item, index) => (
          <span key={index}>{item}</span>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <main className="main-content">
        <h1>All Languages</h1>
        <div className="card-grid">
          {cards.map((card, index) => (
            <LanguageCard key={index} {...card} />
          ))}
        </div>
      </main>
    </>
  );
};

export default Languages;
