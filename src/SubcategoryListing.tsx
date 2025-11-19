import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import Header from "./FrontPage/Header.tsx"
import { FaMapMarkerAlt, FaGlobe, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import AaiSugarAdvert from './Advertisement.js';
declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};
const planTags: Record<string, { label: string; icon: string; color: string }> = {
  Premium: { label: "Trending", icon: "fa-fire", color: "#EED44D" }, // red flame
  Diamond: { label: "Promoted", icon: "fa-crown", color: "#9B59B6" }, // purple crown
  Platinium: { label: "Verified", icon: "fa-check-circle", color: "#2980B9" }, // blue check
  Gold: { label: "featured", icon: "fa-star", color: "#F1C40F" }, // gold star
  Silver: { label: "suggested", icon: "fa-medal", color: "#BDC3C7" }, // silver medal
  Classic: { label: "standard", icon: "fa-tag", color: "#7F8C8D" }, // grey tag
};

type Listing = {
  name: string;
  address: string;
  image: string;
  category: string;
  phone?: string;
  location?: string;
  // Add other fields if needed
  plan?: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  twitter?: string;
};

export default function CategoryListings() {
  const { category, subcategory } = useParams();
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  const decodedSubcategory = subcategory ? decodeURIComponent(subcategory) : "";
  const allowedSubcategories = ["Kirana Store", "Mini Super Market", "Manufacture", "Supermarkets", "Mall", "Hyper Markets"]
  const fetchListings = async () => {
    try {
      const response = await axios.get(`${process.env.REACT_APP_Api}/api/categoryListings/${category}/${subcategory}`, {
        params: {
          name: searchName,
          category: searchCategory,
          location: searchLocation
        }
      });
      setListings(response.data || []);
      console.log('subcategory ', response.data)
    } catch (error) {
      console.error('Error fetching listings:', error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (category && subcategory) {
      fetchListings();
    }
  }, [category, subcategory, searchName, searchCategory, searchLocation]);

  return (<>
    <Header />
    <div className="search-bar-listing ">
      <div className="search-input">
        <i className="fa fa-store" />
        <input type="text" placeholder="Search by store"
          value={searchName}
          onChange={(e) => setSearchName(e.target.value)}
        />
      </div>
      <div className="search-input">
        <i className="fa fa-tags" />
        <input type="text" placeholder="Search by category"
          value={searchCategory}
          onChange={(e) => setSearchCategory(e.target.value)}
        />
      </div>
      <div className="search-input">
        <i className="fa fa-map-marker-alt" />
        <input type="text" placeholder="Search by location"
          value={searchLocation}
          onChange={(e) => setSearchLocation(e.target.value)}
        />
      </div>
    </div>
    <div className="container-fluid sublisting">
      <h2 className="text-center mb-3">
        Listings of {subcategory?.replace('%20', ' ')}
      </h2>
      {/* ✅ Show ad only if subcategory is in allowed list */}
      {subcategory && allowedSubcategories.includes(decodedSubcategory) && (
        <AaiSugarAdvert isListing={false} />
      )}    
        {loading ? (
        <p className="text-center">Loading...</p>
      ) : listings.length > 0 ? (
        <div className="row g-4">
          {listings.map((item, index) => {
            const tag = item.plan ? planTags[item.plan] : null;
            return (
              <div className="col-md-6 col-lg-3" key={index}>
                <div
                  className="card h-100 shadow-sm item-card d-flex flex-column"
                  style={{
                    border: tag ? `5px solid ${tag.color}` : undefined,
                    borderRadius: "15px"
                  }}
                >
                  {item.image && (
                    <img
                      src={`${process.env.REACT_APP_Api}/uploads/listings/${item.image}`}
                      className="card-img-top img-fluid rounded-top"
                      alt={item.name}
                    />
                  )}
                  <div className="card-body d-flex flex-column flex-grow-1">

                    <h5 className="card-title mt-2">{item.name}</h5>
                    {item.location && (
                      <p >
                        <i className="fa fa-globe" style={{ marginRight: 6, color: "#e67e22" }}></i>
                        <strong>Location:</strong> {item.location}
                      </p>
                    )}

                    {tag && (
                      <span className="taglisting" style={{
                        backgroundColor: tag.color, alignSelf: "flex-start",
                        padding: "4px 10px",
                        borderRadius: 20,
                        color: "white",
                        fontWeight: "600",
                        fontSize: 14,
                        marginTop: 8,
                        display: "inline-flex",
                        alignItems: "center"
                      }}>
                        <i className={`fa-solid ${tag.icon}`} style={{ marginRight: 6 }}></i>
                        {tag.label}
                      </span>
                    )}
                    <p className="card-text"><FaMapMarkerAlt className="me-2 text-danger" /><strong>
                      Address:</strong>{item.address}</p>

                    {item.phone && (
                      <p >
                        <i className="fa-solid fa-phone" style={{ marginRight: 6, color: "#27ae60" }}></i>
                        <strong>Phone:</strong>{" "}
                        {Array.isArray(item.phone)
                          ? item.phone.join(", ")
                          : item.phone}
                      </p>
                    )}

                    <p className="card-text mb-1"><strong>Category:</strong> {item.category}</p>

                    <div className="mt-auto">
                      <div className="social-icons mt-3">
                        {item.website && (
                          <a href={item.website} target="_blank" rel="noopener noreferrer" className="me-2">
                            <FaGlobe />
                          </a>
                        )}
                        {item.facebook && (
                          <a href={item.facebook} target="_blank" rel="noopener noreferrer" className="me-2 text-primary">
                            <FaFacebook />
                          </a>
                        )}
                        {item.instagram && (
                          <a href={item.instagram} target="_blank" rel="noopener noreferrer" className="me-2 text-danger">
                            <FaInstagram />
                          </a>
                        )}
                        {item.twitter && (
                          <a href={item.twitter} target="_blank" rel="noopener noreferrer" className="me-2 text-info">
                            <FaTwitter />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="text-center">No listings found for {subcategory}.</p>
      )}
    </div>
    {/* <Footer/> */}
  </>
  );
}
