import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../FrontPage/Header.tsx"
import "./SearchBar.css";
import Footer from "../FrontPage/Footer.tsx";
import AaiSugarAdvert from "../Advertisement.js";

const planTags = {
  Premium: { label: "Trending", icon: "fa-fire", color: "#E74C3C" }, // red flame
  Diamond: { label: "Promoted", icon: "fa-crown", color: "#9B59B6" }, // purple crown
  Platinium: { label: "Verified", icon: "fa-check-circle", color: "#2980B9" }, // blue check
  Gold: { label: "featured", icon: "fa-star", color: "#F1C40F" }, // gold star
  Silver: { label: "suggested", icon: "fa-medal", color: "#BDC3C7" }, // silver medal
  Classic: { label: "standard", icon: "fa-tag", color: "#7F8C8D" }, // grey tag
};

declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};
interface Listing {
  _id: string;
  name: string;
  category: string;
  subcategory?: string;
  location?: string;
  address?: string;
  plan?: string;
  image?: string;
  website?: string;
  userId?: string;
  userName?: string;
  userEmail?: string;
}
const ListingCard = ({ listing }) => {
  const tag = planTags[listing.plan] || null;
  return (
    <>
      <div style={{
        ...styles.cardlisting,
        border: listing.plan === "Premium" ? "5px solid #EFD54E"
          : listing.plan === "Diamond" ? "3px solid #9B59B6"
            : "none",
        transform: listing.plan === "Premium" || listing.plan === "Diamond" ? "scale(1.02)" : "none",
        transition: "transform 0.3s ease",
      }}>
        {listing.image && (
          <img
            src={`${process.env.REACT_APP_Api}/uploads/listings/${listing.image}`}
            alt={listing.name}
            className="imagelisting"
          />
        )}
        <div className="contentlisting">
          <h3>{listing.name}</h3>
          {
            listing.email && (<>
              <p style={styles.infoRow}>
                <i className="fa fa-envelope" style={{ marginRight: 6, color: "#e67e22" }}></i>     {listing.email}
              </p>
            </>)
          }
          {listing.location && (
            <p style={styles.infoRow}>
              <i className="fa fa-globe" style={{ marginRight: 6, color: "#e67e22" }}></i>
              <strong>Location:</strong> {listing.location}
            </p>
          )}
          {listing.address && (
            <p style={styles.infoRow}>
              <i className="fa fa-map-pin" style={{ marginRight: 6, color: "#27ae60" }}></i>
              <strong>Address:</strong> {listing.address}
            </p>
          )}

          {listing.phone && (
            <p style={styles.infoRow}>
              <i className="fa-solid fa-phone" style={{ marginRight: 6, color: "#27ae60" }}></i>
              <strong>Phone:</strong>{" "}
              {Array.isArray(listing.phone)
                ? listing.phone.join(", ")
                : listing.phone}
            </p>
          )}
          {listing.category && (
            <div className="badgeRowlisting"
              style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}
            >
              <span style={{ ...styles.badge, backgroundColor: "#FF6B6B" }}>
                <i className="fa fa-th-large" style={{ marginRight: 6 }}></i>
                {listing.category}
              </span>
              {Array.isArray(listing.subcategory)
                ? listing.subcategory.map((sub, index) => (
                  <span
                    key={index}
                    style={{ ...styles.badge, backgroundColor: "#FFA500", marginRight: "5px" }}
                  >
                    <i className="fa fa-puzzle-piece" style={{ marginRight: 6 }}></i>
                    {sub}
                  </span>
                ))
                : listing.subcategory && (
                  <span style={{ ...styles.badge, backgroundColor: "#FFA500" }}>
                    <i className="fa fa-puzzle-piece" style={{ marginRight: 6 }}></i>
                    {listing.subcategory}
                  </span>
                )}
            </div>
          )}

          <p>
            <strong>Plan: </strong> {listing.plan || "N/A"}
          </p>

          {tag && (
            <span style={{ ...styles.tag, backgroundColor: tag.color }}>
              <i className={`fa-solid ${tag.icon}`} style={{ marginRight: 6 }}></i>
              {tag.label}
            </span>
          )}

          {listing.userId && (
            <p className="userInfolisting">
              <i className="fa-solid fa-user" style={{ marginRight: 6 }}></i>
              {listing.customerName} | {listing.userEmail}
            </p>
          )}

          {listing.website && (
            <p>
              <a
                href={
                  listing.website.startsWith('http://') || listing.website.startsWith('https://')
                    ? listing.website : `https://${listing.website}`} target="_blank" rel="noopener noreferrer" >
                {listing.website}
              </a>
            </p>
          )}
        </div>
      </div>
    </>
  );
};

export default function Listings() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchName, setSearchName] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [searchLocation, setSearchLocation] = useState("");
  async function fetchListings() {
    try {
      const { data } = await axios.get(`${process.env.REACT_APP_Api}/api/getPartListings/search`, {
        params: {
          name: searchName,
          category: searchCategory,
          location: searchLocation
        }
      });
      setListings(data.data);
    } catch (error) {
      console.error("Failed to fetch listings", error);
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    fetchListings();
  }, [searchName, searchCategory, searchLocation]);

  if (loading) return <p style={{ textAlign: "center" }}>Loading listings...</p>;

  return (
    <>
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
          <input type="text" placeholder="Search by Category"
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
      <AaiSugarAdvert isListing={true}/>
      <div className="containerlisting">
        {listings.length === 0 ? (
          <p>No listings found.</p>
        ) : (listings.map((listing) => (
          <>
            <ListingCard key={listing._id} listing={listing} />
          </>
        ))
        )}
      </div>

    </>
  );
}

const styles = {
  cardlisting: {
    background: "white",
    borderRadius: 8,
    boxShadow: "0 3px 12px rgba(0,0,0,0.1)",
    overflow: "hidden",
    display: "flex",
    boxSizing: 'border-box',
    flexDirection: "column" as React.CSSProperties["flexDirection"],
  } as React.CSSProperties,

  infoRow: {
    display: "flex",
    alignItems: "center",
    gap: "4px",
    margin: "2px 0"
  } as React.CSSProperties,

  badge: {
    padding: "5px 12px",
    borderRadius: "20px",
    color: "#fff",
    fontWeight: "bold",
    fontSize: "13px",
    display: "inline-flex",
    alignItems: "center",
  } as React.CSSProperties,

  tag: {
    alignSelf: "flex-start",
    padding: "4px 10px",
    borderRadius: 20,
    color: "white",
    fontWeight: "600",
    fontSize: 14,
    marginTop: 8,
    display: "inline-flex",
    alignItems: "center",
  } as React.CSSProperties,
};
