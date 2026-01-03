import React from "react";
import { useParams } from "react-router-dom";
import "./Playground.css";

const PlayGround = () => {
  const { slug } = useParams();

  const handleToggle = (e) => {
    const node = e.currentTarget;
    const arrowBtn = node.querySelector(".arrow-btn");
    const children = node.nextElementSibling;

    if (!arrowBtn || !children || !children.classList.contains("children")) return;

    const isOpen = children.classList.contains("show");
    arrowBtn.style.transform = isOpen ? "rotate(0deg)" : "rotate(180deg)";
    children.classList.toggle("show");
  };

  return (
    <div className="tree">
      <h2 style={{ color: "white", textAlign: "center", marginBottom: "2rem" }}>
        Playground for <span style={{ color: "#1e90ff" }}>{slug}</span>
      </h2>

      <div className="card">
        <div className="node" onClick={handleToggle}>
          <button className="arrow-btn" aria-label="Toggle submenu">&#9660;</button>
          <span className="title">Welcome to the career path</span>
          <div className="info">23 min ▪ 0 / 7</div>
        </div>
        <div className="children">
          <div className="node" onClick={handleToggle}>
            <button className="arrow-btn" aria-label="Toggle submenu">&#9660;</button>
            <span className="title">Getting started</span>
            <div className="info">12 min ▪ 0 / 2</div>
          </div>
          <div className="children">
            <div className="leaf">
              <span className="play-icon">▶</span>
              <span className="leaf-title">Welcome to the Frontend Path</span>
              <span className="duration">3:04</span>
              <span className="sample">SAMPLE</span>
            </div>
            <div className="leaf">
              <span className="play-icon">▶</span>
              <span className="leaf-title">Let's Make a Cake!</span>
              <span className="duration">5:48</span>
              <span className="sample">SAMPLE</span>
            </div>
            <div className="leaf">
              <span className="play-icon">▶</span>
              <span className="leaf-title">The Scrimba Community</span>
              <span className="duration">3:12</span>
              <span className="sample">SAMPLE</span>
            </div>
          </div>

          <div className="node">
            <button className="arrow-btn invisible" aria-label="No submenu">&#9660;</button>
            <span className="title">Your own personalized web app</span>
            <div className="info">11 min ▪ 0 / 5</div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="node">
          <button className="arrow-btn invisible" aria-label="No submenu">&#9660;</button>
          <span className="title">Web dev basics</span>
          <div className="info">6.2 hrs ▪ 0 / 80</div>
        </div>
      </div>

      <div className="card">
        <div className="node">
          <button className="arrow-btn invisible" aria-label="No submenu">&#9660;</button>
          <span className="title">Making websites interactive</span>
          <div className="info">9.6 hrs ▪ 0 / 144</div>
        </div>
      </div>

      <div className="card">
        <div className="node">
          <button className="arrow-btn invisible" aria-label="No submenu">&#9660;</button>
          <span className="title">Accessible development</span>
          <div className="info">95 min ▪ 0 / 23</div>
        </div>
      </div>

      <div className="card">
        <div className="node">
          <button className="arrow-btn invisible" aria-label="No submenu">&#9660;</button>
          <span className="title">Essential CSS concepts</span>
          <div className="info">4.5 hrs ▪ 0 / 50</div>
        </div>
      </div>
    </div>
  );
};

export default PlayGround;
