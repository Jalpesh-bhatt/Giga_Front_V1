import React, { useState,useEffect } from 'react';

import { Navigate } from 'react-router-dom';
import Footer from './FrontPage/Footer.tsx';
import Header from './FrontPage/Header.tsx';
import axios from 'axios';
import Mylisting from './Listings/Mylisting.tsx';
declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};

export default function ProfilePage() {
  const userName = localStorage.getItem('userName') || "John Doe";
  const userEmail = localStorage.getItem('userEmail') || "john.doe@example.com";
  const [activeTab, setActiveTab] = useState('profile');
    const [listings, setListings] = useState([]);
   useEffect(() => {
      const userId = localStorage.getItem('userId');
            console.log(userId)
      if (userId) {
        axios.get(`${process.env.REACT_APP_Api}/api/getlistings/user-listings/${userId}`)
          .then(res => {
            setListings(res.data.data);
          })
          .catch(err => {
            console.error('Error fetching listings:', err);
          });
      }
    }, []);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: userName,
    email: userEmail,
    phone: "+1 (555) 123-4567",
    location: "New York, USA",
    bio: "Passionate about web development and creating beautiful user experiences."
  });

  if (!userName || !userEmail) {
    return <Navigate to="/404" replace />;
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
    // In a real app, you would update user data here
  };

  return (
     <> <Header/>
         <div className="" style={{ minHeight: '100vh', backgroundColor: '#f9f2f2', paddingTop: '120px' }}>
      <div className="container">
        <div className="profile-header text-center mb-5 animate-fade-in">
          <div className="profile-avatar">
            <div className="avatar-container">
              <div className="avatar-circle">
                <i className="fa-solid fa-user fa-3x text-white"></i>
              </div>
              <div className="status-indicator"></div>
            </div>
          </div>
          <h1 className="mt-3 mb-1" style={{ color: '#57252D', fontWeight: '600' }}>{formData.name}</h1>
          <p className="text-muted">{formData.email}</p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="profile-card card border-0 shadow-lg animate-slide-up">
              <div className="card-body p-0">
                <div className="profile-tabs d-flex border-bottom" style={{ backgroundColor: '#fff' }}>
                  <button 
                    className={`tab-button ${activeTab === 'profile' ? 'active' : ''}`}
                    onClick={() => setActiveTab('profile')}>
                    <i className="fa-solid fa-user me-2"></i> Profile
                  </button>
                  <button 
                    className={`tab-button ${activeTab === 'Listing' ? 'active' : ''}`}
                    onClick={() => setActiveTab('Listing')}
                  >
                    <i className="fa-solid fa-gear me-2"></i> My Listings
                  </button>
                  <button 
                    className={`tab-button ${activeTab === 'activity' ? 'active' : ''}`}
                    onClick={() => setActiveTab('activity')}
                  >
                    <i className="fa-solid fa-chart-line me-2"></i> Activity
                  </button>
                </div>
                
                <div className="tab-content p-4">
                  {activeTab === 'profile' && (
                    <div className="profile-info animate-fade-in">
                      {isEditing ? (
                        <form onSubmit={handleSubmit}>
                          <div className="mb-3">
                            <label className="form-label text-dark">Full Name</label>
                            <input 
                              type="text" 
                              className="form-control"
                              name="name"
                              value={formData.name}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="mb-3">
                            <label className="form-label text-dark">Email Address</label>
                            <input 
                              type="email" 
                              className="form-control"
                              name="email"
                              value={formData.email}
                              onChange={handleInputChange}
                            />
                          </div>
                          <div className="mb-3">
                            <label className="form-label text-dark">Phone</label>
                            <input 
                              type="text" 
                              className="form-control"
                              name="phone"
                              value={formData.phone}
                              onChange={handleInputChange}
                            />
                          </div>
                         
                          <div className="d-flex justify-content-end gap-2">
                            <button 
                              type="button" 
                              className="btn btn-outline-secondary"
                              onClick={() => setIsEditing(false)}
                            >
                              Cancel
                            </button>
                            <button 
                              type="submit" 
                              className="btn text-white"
                              style={{ backgroundColor: '#57252D' }}
                            >
                              Save Changes
                            </button>
                          </div>
                        </form>
                      ) : (
                        <>
                          <div className="profile-item d-flex align-items-center mb-3">
                            <div className="icon-container me-3">
                              <i className="fa-solid fa-user fa-lg" style={{ color: '#57252D' }}></i>
                            </div>
                            <div>
                              <h6 className="mb-0 text-muted">Full Name</h6>
                              <p className="mb-0">{formData.name}</p>
                            </div>
                          </div>
                          
                          <div className="profile-item d-flex align-items-center mb-3">
                            <div className="icon-container me-3">
                              <i className="fa-solid fa-envelope fa-lg" style={{ color: '#57252D' }}></i>
                            </div>
                            <div>
                              <h6 className="mb-0 text-muted">Email Address</h6>
                              <p className="mb-0">{formData.email}</p>
                            </div>
                          </div>
                          
                          <div className="profile-item d-flex align-items-center mb-3">
                            <div className="icon-container me-3">
                              <i className="fa-solid fa-phone fa-lg" style={{ color: '#57252D' }}></i>
                            </div>
                            <div>
                              <h6 className="mb-0 text-muted">Phone</h6>
                              <p className="mb-0">{formData.phone}</p>
                            </div>
                          </div>
                          
                          <div className="profile-item d-flex align-items-center mb-3">
                            <div className="icon-container me-3">
                              <i className="fa-solid fa-location-dot fa-lg" style={{ color: '#57252D' }}></i>
                            </div>
                            <div>
                              <h6 className="mb-0 text-muted">Location</h6>
                              <p className="mb-0">{formData.location}</p>
                            </div>
                          </div>
                          
                          <div className="text-center">
                            <button 
                              className="btn text-white"
                              style={{ backgroundColor: '#57252D' }}
                              onClick={() => setIsEditing(true)}
                            >
                              <i className="fa-solid fa-pen me-2"></i> Edit Profile
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                  
                  {activeTab === 'Listing' && (
                    <> <div className="settings-content animate-fade-in">
                        <Mylisting/>
                        </div>
                    </>
                    // <div className="settings-content animate-fade-in">
                    //   <h5 className="mb-4" style={{ color: '#57252D' }}>Listings</h5>
                    //   <div className="mb-4">
                    //     <h6 className="mb-3">Privacy Settings</h6>
                    //     <div className="form-check form-switch mb-2">
                    //       <input className="form-check-input" type="checkbox" id="emailNotifications" defaultChecked />
                    //       <label className="form-check-label" htmlFor="emailNotifications">
                    //         Email Notifications
                    //       </label>
                    //     </div>
                    //     <div className="form-check form-switch mb-2">
                    //       <input className="form-check-input" type="checkbox" id="profileVisibility" defaultChecked />
                    //       <label className="form-check-label" htmlFor="profileVisibility">
                    //         Profile Visibility
                    //       </label>
                    //     </div>
                    //   </div>
                      
                    //   <div className="mb-4">
                    //     <h6 className="mb-3">Change Password</h6>
                    //     <div className="mb-3">
                    //       <label className="form-label">Current Password</label>
                    //       <input type="password" className="form-control" />
                    //     </div>
                    //     <div className="mb-3">
                    //       <label className="form-label">New Password</label>
                    //       <input type="password" className="form-control" />
                    //     </div>
                    //     <div className="mb-3">
                    //       <label className="form-label">Confirm New Password</label>
                    //       <input type="password" className="form-control" />
                    //     </div>
                    //     <button className="btn btn-sm text-white" style={{ backgroundColor: '#57252D' }}>
                    //       Update Password
                    //     </button>
                    //   </div>
                    // </div>
                  )}
                  
                  {/* {activeTab === 'activity' && (
                    <div className="activity-content animate-fade-in">
                      <h5 className="mb-4" style={{ color: '#57252D' }}>Recent Activity</h5>
                      
                      <div className="timeline">
                        <div className="timeline-item">
                          <div className="timeline-icon" style={{ backgroundColor: '#57252D' }}>
                            <i className="fa-solid fa-check text-white"></i>
                          </div>
                          <div className="timeline-content">
                            <h6>Profile Updated</h6>
                            <p className="small text-muted mb-0">You updated your profile information</p>
                            <span className="timeline-date">Today, 10:30 AM</span>
                          </div>
                        </div>
                        
                        <div className="timeline-item">
                          <div className="timeline-icon" style={{ backgroundColor: '#ffc107' }}>
                            <i className="fa-solid fa-star text-white"></i>
                          </div>
                          <div className="timeline-content">
                            <h6>New Review</h6>
                            <p className="small text-muted mb-0">You received a new 5-star review</p>
                            <span className="timeline-date">Yesterday, 3:45 PM</span>
                          </div>
                        </div>
                        
                        <div className="timeline-item">
                          <div className="timeline-icon" style={{ backgroundColor: '#0d6efd' }}>
                            <i className="fa-solid fa-plus text-white"></i>
                          </div>
                          <div className="timeline-content">
                            <h6>Listing Added</h6>
                            <p className="small text-muted mb-0">You added a new listing "Luxury Apartment"</p>
                            <span className="timeline-date">June 1, 2025</span>
                          </div>
                        </div>
                        
                        <div className="timeline-item">
                          <div className="timeline-icon" style={{ backgroundColor: '#198754' }}>
                            <i className="fa-solid fa-lock text-white"></i>
                          </div>
                          <div className="timeline-content">
                            <h6>Password Changed</h6>
                            <p className="small text-muted mb-0">You successfully changed your password</p>
                            <span className="timeline-date">May 28, 2025</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )} */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer/>
    </div>
     </>
  );
}