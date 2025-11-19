import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};
export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationErrors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      validationErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      validationErrors.email = 'Invalid email';
    }

    if (!password.trim()) {
      validationErrors.password = 'Password is required';
    }

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      try {
        const response = await axios.post(`${process.env.REACT_APP_Api}/api/auth/login`, { email, password });
        console.log('Login successful:', response.data);

        // Optionally save user data to localStorage or context
  const { name, email: userEmail,id } = response.data.user;
        // Store only name and email in localStorage
                localStorage.setItem('id', id);
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', userEmail);
         console.log('Logged in as:', {
          id:localStorage.getItem('id'),
        name: localStorage.getItem('userName'),
        email: localStorage.getItem('userEmail'),
      });

        // Redirect to dashboard or home page
        navigate('/');
      } catch (error) {
        if (error.response && error.response.data) {
          alert(error.response.data.message);
        } else {
          alert('Login failed. Please try again later.');
        }
        console.error('Login error:', error);
      }
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3 position-relative">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="Enter email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {errors.email && (
              <div className="invalid-feedback d-flex align-items-center">
                <i className="fa-solid fa-circle-info me-2"></i>
                {errors.email}
              </div>
            )}
          </div>
          <div className="mb-3 position-relative">
            <label className="form-label">Password</label>
            <input
              type="password"
              className={`form-control ${errors.password ? 'is-invalid' : ''}`}
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {errors.password && (
              <div className="invalid-feedback d-flex align-items-center">
                <i className="fa-solid fa-circle-info me-2"></i>
                {errors.password}
              </div>
            )}
          </div>
          <button type="submit" className="btn submit-btn w-100">Login</button>
          {/* <p className="mt-3 text-center text-white">
            Don't have an account? <Link to="/register" className="auth-link">Register</Link>
          </p> */}
        </form>
      </div>
    </div>
  );
}
