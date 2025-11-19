import React from "react";

const AaiSugarAdvert = ({isListing=false}) => {
  return (
    <div className="container ">
      <div
        className="rounded card shadow overflow-hidden mb-5"
        style={{
          backgroundColor: "#fffaf5",
          marginTop:isListing?'189px':'0px'
        }}
      >
        <div className="row g-0 align-items-center">
          {/* Left Side - Image */}
          <div className="col-md-5 d-flex justify-content-center align-items-center">
            <img
              src="/assets/Images/advertisement/aaisugar.jpg"
              alt="Aai Sugar"
              className="img-fluid rounded m-3"
              style={{
                width: "285px",
                height: "365px",
                objectFit: "cover",
              }}
            />
          </div>

          {/* Right Side - Description */}
          <div className="col-md-7 p-4">
            <h2 className="fw-bold" style={{ color: "#57252D" }}>
              Aai Sugar – Pure & Bone Powder Free
            </h2>

            <p className="fs-5 text-dark">
              Aai Sugar is a premium refined sugar brand delivering purity,
              hygiene, and trust. Our sugar is{" "}
              <strong>100% free from bone powder</strong>, ensuring ethical and
              vegetarian-friendly processing. Produced under strict FSSAI & ISO
              standards, it offers natural whiteness without chemical whiteners.
            </p>

            <ul
              className="fw-bold"
              style={{ color: "#FF8C00", fontSize: "1rem" }}
            >
              <li>No Bone Powder – 100% Vegetarian</li>
              <li>Hygienically Packed</li>
              <li>Natural Sweetness, No Artificial Whiteners</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AaiSugarAdvert;
