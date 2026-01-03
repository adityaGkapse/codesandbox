import React, { useState, useEffect } from "react";
import "./ReviewsSection.css"; // Add your styles here

const allReviews = [
  {
    name: "Simone Gorff",
    date: "2 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Left a 5-star rating. Excellent!",
  },
  {
    name: "Ryan Bauer",
    date: "2 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    text: "Left a 5-star rating. Excellent!",
  },
  {
    name: "Yaşar Aksanoğlu",
    date: "3 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/men/33.jpg",
    text: "Görülmesi gereken bir yer.",
  },
  {
    name: "Joy Eller",
    date: "4 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    text: "Great place to learn about so many things 😍",
  },
  {
    name: "Balachandar K",
    date: "5 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/men/45.jpg",
    text: "Left a 5-star rating. Excellent!",
  },
  {
    name: "Bryan Choi",
    date: "6 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/men/12.jpg",
    text: "Parking is a bit of hassle, but awesome place to visit",
  },
  {
    name: "Simone Gorff",
    date: "2 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Left a 5-star rating. Excellent!",
  },
  {
    name: "Ryan Bauer",
    date: "2 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    text: "Left a 5-star rating. Excellent!",
  },
  {
    name: "Yaşar Aksanoğlu",
    date: "3 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/men/33.jpg",
    text: "Görülmesi gereken bir yer.",
  },
  {
    name: "Joy Eller",
    date: "4 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    text: "Great place to learn about so many things 😍",
  },
  {
    name: "Simone Gorff",
    date: "2 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Left a 5-star rating. Excellent!",
  },
  {
    name: "Ryan Bauer",
    date: "2 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    text: "Left a 5-star rating. Excellent!",
  },
  {
    name: "Yaşar Aksanoğlu",
    date: "3 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/men/33.jpg",
    text: "Görülmesi gereken bir yer.",
  },
  {
    name: "Joy Eller",
    date: "4 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    text: "Great place to learn about so many things 😍",
  },{
    name: "Simone Gorff",
    date: "2 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    text: "Left a 5-star rating. Excellent!",
  },
  {
    name: "Ryan Bauer",
    date: "2 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/men/65.jpg",
    text: "Left a 5-star rating. Excellent!",
  },
  {
    name: "Yaşar Aksanoğlu",
    date: "3 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/men/33.jpg",
    text: "Görülmesi gereken bir yer.",
  },
  {
    name: "Joy Eller",
    date: "4 days ago",
    platform: "Google",
    avatar: "https://randomuser.me/api/portraits/women/22.jpg",
    text: "Great place to learn about so many things 😍",
  },
];

const ReviewsSection = () => {
  const [visibleCount, setVisibleCount] = useState(6);

  const showMore = () => {
    setVisibleCount((prev) => prev + 3);
  };

  const visibleReviews = allReviews.slice(0, visibleCount);

  return (
    <section className="review-section">
      <h2>What our customers say</h2>
      <div className="review-list">
        {visibleReviews.map((review, index) => (
          <div key={index} className="review-wrapper">
            <div className="review-card">
              <div className="stars">★★★★★</div>
              <p>{review.text}</p>
              <div className="bubble-tail"></div>
            </div>
            <div className="reviewer">
              <img src={review.avatar} alt={review.name} />
              <div className="info">
                <strong>{review.name}</strong>
                <span>
                  {review.date} on <a href="#">{review.platform}</a>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < allReviews.length && (
        <button onClick={showMore} className="btn btn-primary show-more">
          Show More
        </button>
      )}
    </section>
  );
};

export default ReviewsSection;
