import React from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';

export default function SubCategory() {
  const { type } = useParams<{ type: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as {
    display: string;
    subcategories: string[];
  };

  const display = state?.display || type;
  const subcategories = state?.subcategories || [];

  const handleClick = (categoryName: string, subcategoryName: string) => {
    const encodedSubcategory = encodeURIComponent(subcategoryName);
    navigate(`/${categoryName}/${encodedSubcategory}`);
  };

  return (
    <div className="subcategory-page container mt-5">
      <h2 className="section-title text-center mb-4">
        Subcategories of {display}
      </h2>

      {subcategories.length > 0 ? (
        <div className="row g-4">
          {subcategories.map((item, index) => (
            <div
              className="col-6 col-md-4 col-lg-3"
              key={index}
              onClick={() => handleClick(display ?? '', item)}
            >
              <div className="subcategory-card animate-pop">
                <div className="subcategory-icon">✨</div>
                <h5 className="subcategory-title mt-2">{item}</h5>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center coming-soon-box">
          <p className="coming-soon-text">🚧 Subcategories coming soon 🚧</p>
        </div>
      )}
    </div>
  );
}
