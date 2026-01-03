import React from "react";
// import "./App.css"; // or Card.css if separated
import { useNavigate } from "react-router-dom";

const Card = ({ course, clickable = false, redirectToPlayground = false }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!clickable) return;
    if (redirectToPlayground) {
      window.location.href = `/playground?course=${course.slug}`;
    } else {
      navigate("/languages");
    }
  };

  return (
    <div
      className="card"
      onClick={handleClick}
      style={{ cursor: clickable ? "pointer" : "default" }}
    >
      {course.badges?.map((badge, i) => (
        <span key={i} className={`badge ${badge.toLowerCase()}`}>
          {badge}
        </span>
      ))}
      <h2 className="tooltip-wrapper">
        {course.title}
        <span className="tooltip-text">{course.tooltip}</span>
      </h2>
      <p>{course.description}</p>
      <div className="card-footer">
        {course.footer.map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
};

export default Card;
