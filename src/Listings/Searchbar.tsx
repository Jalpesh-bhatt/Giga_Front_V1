import React from "react";
import "./SearchBar.css";

export default function SearchBar() {
  return (
    <div className="search-bar-listing ">
      <div className="search-input">
        <i className="fa fa-store" />
        <input
          type="text"/>
      </div>
      <div className="search-input">
        <i className="fa fa-tags" />
        <input
          type="text"
          placeholder="Search by category"
        />
      </div>
      <div className="search-input">
        <i className="fa fa-map-marker-alt" />
        <input
          type="text"
          placeholder="Search by location"
        />
      </div>
    </div>
  );
}
