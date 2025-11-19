import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from 'react-bootstrap';
import axios from 'axios';

declare var process: {
  env: {
    [key: string]: string | undefined;
  };
};

interface Category {
  _id: string;
  title: string;
  categoryname: string;
  image: string;
  description: string;
  route: string;
  subcategory?: string[];
}

export default function Content() {
  const navigate = useNavigate();
  const [categoryData, setCategoryData] = useState<Category[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const handleClick = (category: Category) => {
    const route = category.categoryname;
    navigate(`/subcategory/${route}`, {
      state: {
        display: category.title,
        subcategories: category.subcategory || [],
      },
    });
  };

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.REACT_APP_Api}/api/admin/category/getcategory?paginate=false`
      );
      // console.log(process.env.REACT_APP_Api);
      
      setCategoryData(response.data.data);
    } catch (error) {
      console.error('Error fetching data:', error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <>
      {/* Banner & Search Section - Optional */}
      {/* <div className="banner-container">
        <img src="assets/Images/upscalemedia-transformed1.jpeg" alt="Banner" className="banner-image" />
        <div className="search-bar-container">
          <div className="search-bar">
            <input type="text" placeholder="Keywords" className="form-control" />
            <input type="text" placeholder="Categories" className="form-control" />
            <input type="text" placeholder="Locations" className="form-control" />
            <button className="btn search-btn">Search</button>
          </div>
        </div>
      </div> */}

      <div className="container category-section mt-5">
        <h2 className="section-title text-center mb-4">Explore Categories</h2>

        {loading ? (
          <div className="d-flex justify-content-center align-items-center" style={{ height: '50vh' }}>
            <div className="custom-spinner"></div>
          </div>
        ) : categoryData.length === 0 ? (
          <div className="text-center text-muted fs-5">No category found</div>
        ) : (
          <div className="row g-4">
            {categoryData.map((category, _id) => (
              <div className="col-12 col-md-4 col-lg-3" key={_id}>
                <Card className="category-card text-center" onClick={() => handleClick(category)}>
                  {category.image ? (
                    <Card.Img
                      variant="top"
                      style={{ height: '200px', objectFit: 'cover' }}
                      src={`${process.env.REACT_APP_Api}/uploads/categories/${category.image.trim()}`}
                      onError={(e: any) => {
                        e.target.onerror = null;
                        e.target.src = '';
                      }}
                    />
                  ) : (
                    <div
                      className="d-flex align-items-center justify-content-center bg-secondary text-white fw-bold"
                      style={{
                        height: '200px',
                        borderRadius: '0.375rem',
                        fontSize: '48px',
                      }}
                    >
                      {category.categoryname?.charAt(0).toUpperCase() || "?"}
                    </div>
                  )}
                  <Card.Body>
                    <Card.Title className="category-title mt-2">{category.categoryname}</Card.Title>
                    <Card.Text>{category.description}</Card.Text>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
