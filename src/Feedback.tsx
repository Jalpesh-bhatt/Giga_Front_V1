import React, { useState } from 'react';
import Footer from './FrontPage/Footer.tsx';
import axios from 'axios';
declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};

export default function FeedbackPage() {
 const [rating, setRating] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleRatingChange = (value) => {
    setRating(value);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${process.env.REACT_APP_Api}/api/feedback/submit`, {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        rating: rating,
      });

      if (res.status === 201) {
        alert('Feedback submitted successfully!');
        setFormData({ name: '', email: '', message: '' });
        setRating(0);
      }
    } catch (error) {
      console.error(error);
      alert('Something went wrong!');
    }
  };

  return (
  <>
      <div className="feedback-page">
      <div className="feedback-header text-center py-5">
        <h1>We Value Your Feedback</h1>
        <p>Your feedback helps us improve and serve you better.</p>
      </div>

      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <form className="feedback-form" onSubmit={handleSubmit}>
              <div className="mb-3">
                <input type="text" className="form-control" name="name" placeholder="Your Name"  value={formData.name} onChange={handleChange} required />
              </div>
              <div className="mb-3">
                <input type="email" className="form-control"  name="email"
                    value={formData.email}
                    onChange={handleChange}placeholder="Your Email" required />
              </div>
              <div className="mb-3">
                <textarea className="form-control"    name="message"
                    value={formData.message}
                    onChange={handleChange} placeholder="Your Feedback" required></textarea>
              </div>
              <div className="mb-3">
                <label className="form-label">Your Rating:</label>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map((value) => (
                    <span
                      key={value}
                      onClick={() => handleRatingChange(value)}
                      style={{ cursor: 'pointer', fontSize: '24px', color: value <= rating ? '#FFD700' : '#ccc' }}
                    >
                      ★
                    </span>
                  ))}
                </div>
              </div>
              <button type="submit" className="btn submit-btn">Submit Feedback</button>
            </form>
          </div>
        </div>
      </div>
    </div>
    <Footer/>
  </>
  );
}
