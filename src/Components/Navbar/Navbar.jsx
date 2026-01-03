import React, { useEffect, useState } from 'react';
import './Navbar.css';
import { useNavigate } from 'react-router-dom'; // ⬅ import navigate

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(true);
  const navigate = useNavigate(); // ⬅ hook to navigate

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }, [darkMode]);

  const handleLoginClick = () => {
    navigate('/login'); // ⬅ redirect to login page
  };

  const handleSignUpClick = () => {
    navigate('/login'); // ⬅ you can change this to `/signup` if you want separate page
  };

  return (
    <nav className="navbar">
      <div className="logo">
        <a href="/">PlayGround</a>
      </div>

      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="#">Tutorials</a></li>
        <li><a href="/Languages">Languages</a></li>
        <li><a href="#">Contact</a></li>
      </ul>

      <div className="auth-buttons">
        <button className="btn btn-dark" onClick={handleLoginClick}>Login</button>
        <button className="btn btn-primary" onClick={handleSignUpClick}>Sign Up</button>

        <button
          id="theme-toggle"
          className="btn toggle"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? 'Switch to Light' : 'Switch to Dark'}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
