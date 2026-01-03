import React from "react";
import Navbar from "./Components/Navbar/Navbar";
import Dashboard from "./Components/DashboardPage/Dashboard";
import ReviewsSection from "./Components/ReviewsSection/ReviewsSection";
import Languages from "./Components/LanguagesPage/Languages";
import PlayGround from "./Components/PlayGround/PlayGround";
import Login from './Components/Auth/LoginPage';



import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from 'jwt-decode';

import "./App.css";

function LoginPage() {
  const navigate = useNavigate();

  return (
    <div className="login-page" style={{ padding: 20, textAlign: "center" }}>
      <h2>Login with Google</h2>
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          const decodedUser = jwtDecode(credentialResponse.credential);
          console.log("Decoded user:", decodedUser);

          // Save user info to localStorage
          localStorage.setItem("user", JSON.stringify(decodedUser));

          // Redirect to dashboard
          navigate("/dashboard");
        }}
        onError={() => {
          console.log("Login Failed");
        }}
      />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/languages" element={<Languages />} />
        <Route path="/playground/:slug" element={<PlayGround />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
