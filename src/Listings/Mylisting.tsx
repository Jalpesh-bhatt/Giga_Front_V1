import React, { useEffect, useState } from 'react';
import axios from 'axios';
// import './Mylisting.css';

type Listing = {
  _id: string;
  image?: string;
  name?: string;
  address?: string;
  phone?: string;
  email?: string;
  location?: string;
  website?: string;
  membership?: string;
  plan?: string;
  category?: string;
  subcategory?: string;
  social?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    threads?: string;
  };
};
declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};
export default function Mylisting() {
  const [listings, setListings] = useState<Listing[]>([]);

  useEffect(() => {
    const userId = localStorage.getItem('id');
    if (userId) {
      console.log(userId)
      axios.get(`${process.env.REACT_APP_Api}/api/getlistings/user-listings/${userId}`)
        .then(res => {
          setListings(res.data.data);
          console.log(res.data.data);
        })
        .catch(err => {
          console.error('Error fetching listings:', err);
        });
    }
  }, []);

  return (
    <div className="listing-container">
      <h2 className="listing-title">My Listings</h2>
      {listings.length > 0 ? (
        listings.map(listing => (
          <div key={listing._id} className="listing-card">
            {listing.image && (
              <img
                src={listing.image.startsWith('http') ? listing.image : `${process.env.REACT_APP_Api}/uploads/listings/${listing.image}`}
                alt={listing.name}
                className="listing-image"
              />
            )}
            <div className="listing-content">
              <h3 className="listing-name">{listing.name}</h3>

              {listing.address && <p><i className="fas fa-map-marker-alt listing-icon"></i> {listing.address}</p>}
              {listing.phone && <p><i className="fas fa-phone listing-icon"></i> {listing.phone}</p>}
              {listing.email && <p><i className="fas fa-envelope listing-icon"></i> {listing.email}</p>}
              {listing.location && <p><i className="fas fa-location-dot listing-icon"></i> {listing.location}</p>}
              {listing.website && (
                <p>
                  <i className="fas fa-globe listing-icon"></i>
                  <a href={listing.website} target="_blank" rel="noopener noreferrer" className="listing-link">
                    {listing.website}
                  </a>
                </p>
              )}

              {(listing.plan) && (
                <p className="listing-badges">
                  {listing.plan && <span className="listing-badge">{listing.plan}</span>}
                </p>
              )}

              {(listing.category || listing.subcategory) && (
                <p className="listing-meta">
                  {listing.category} {listing.subcategory && `> ${listing.subcategory}`}
                </p>
              )}

              {listing.social && (
                <div className="listing-social">
                  {listing.social.facebook && (
                    <a href={listing.social.facebook} target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-facebook-f"></i>
                    </a>
                  )}
                  {listing.social.instagram && (
                    <a href={listing.social.instagram} target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-instagram"></i>
                    </a>
                  )}
                  {listing.social.linkedin && (
                    <a href={listing.social.linkedin} target="_blank" rel="noopener noreferrer">
                      <i className="fab fa-linkedin-in"></i>
                    </a>
                  )}
                  {listing.social.threads && (
                    <a href={listing.social.threads} target="_blank" rel="noopener noreferrer">
                      <i className="fa-brands fa-threads"></i>
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))
      ) : (
        <p className="listing-empty">No listings found.</p>
      )}
    </div>
  );
}
