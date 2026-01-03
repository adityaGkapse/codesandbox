// Components/Auth/LoginPage.jsx
import React from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import { useNavigate } from 'react-router-dom';

const LoginPage = () => {
  const navigate = useNavigate();

  return (
    <div className="login-container">
      <h2>Login with Google</h2>
      <GoogleLogin
        onSuccess={(credentialResponse) => {
          const decodedUser = jwtDecode(credentialResponse.credential);
          localStorage.setItem('user', JSON.stringify(decodedUser));
          navigate('/dashboard');
        }}
        onError={() => {
          console.log('Login Failed');
        }}
      />
    </div>
  );
};

export default LoginPage;
