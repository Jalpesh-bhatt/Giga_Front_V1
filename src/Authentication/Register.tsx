import React, { useState} from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};
export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

 const validate = () => {
  const newErrors = {};

  if (!formData.name.trim()) newErrors.name = 'Name is required';

  if (!formData.email.trim()) {
    newErrors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    newErrors.email = 'Invalid email';
  }

  if (!formData.password.trim()) {
    newErrors.password = 'Password is required';
  }

  if (!formData.confirmPassword.trim()) {
    newErrors.confirmPassword = 'Confirm Password is required';
  } else if (formData.password !== formData.confirmPassword) {
    newErrors.confirmPassword = 'Passwords do not match';
  }

  return newErrors;
};

 const handleSubmit = async (e) => {
  e.preventDefault();
  const validationErrors = validate();
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length === 0) {
    try {
      const response = await axios.post(`${process.env.REACT_APP_Api}/api/auth/register`, formData);
      console.log('Register success:', response.data);
      // Optionally redirect or show a success message here
      alert('Registration successful! You can now login.');
      setFormData({ name: '', email: '', password: '', confirmPassword: '' });
    } catch (error) {
      if (error.response && error.response.data) {
        // Show error message from backend, e.g. email already registered
        alert(error.response.data.message);
      } else {
        alert('Registration failed. Please try again later.');
      }
      console.error('Registration error:', error);
    }
  }
};
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Register</h2>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-3 position-relative">
            <label className="form-label">Full Name</label>
            <input
              type="text"
              name="name"
              className={`form-control ${errors.name ? 'is-invalid' : ''}`}
              placeholder="Enter full name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && (
              <div className="invalid-feedback d-flex align-items-center">
                <i className="fa-solid fa-circle-info me-2"></i>
                {errors.name}
              </div>
            )}
          </div>

          {/* Email */}
          <div className="mb-3 position-relative">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className={`form-control ${errors.email ? 'is-invalid' : ''}`}
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && (
              <div className="invalid-feedback d-flex align-items-center">
                <i className="fa-solid fa-circle-info me-2"></i>
                {errors.email}
              </div>
            )}
          </div>

          {/* Password */}
          <div className="mb-3 position-relative">
            <label className="form-label">Password</label>
            <input
              type="password"
              name="password"
              className={`form-control ${errors.password ? 'is-invalid' : ''}`}
              placeholder="Enter password"
              value={formData.password}
              onChange={handleChange}
            />
            {errors.password && (
              <div className="invalid-feedback d-flex align-items-center">
                <i className="fa-solid fa-circle-info me-2"></i>
                {errors.password}
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="mb-3 position-relative">
            <label className="form-label">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              className={`form-control ${errors.confirmPassword ? 'is-invalid' : ''}`}
              placeholder="Confirm password"
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            {errors.confirmPassword && (
              <div className="invalid-feedback d-flex align-items-center">
                <i className="fa-solid fa-circle-info me-2"></i>
                {errors.confirmPassword}
              </div>
            )}
          </div>

          <button type="submit" className="btn submit-btn w-100">Register</button>
          <p className="mt-3 text-center text-white">
            Already have an account? <Link to="/login" className="auth-link">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
