import { useNavigate } from "react-router-dom";

const GalleryCard = ({ blog }) => {
  const navigate = useNavigate();

  return (
    <div className="gallerycard" onClick={() => navigate(`/blog/${blog.id}`)}>
      <img src={blog.image} alt={blog.title} />
      <div className="gallerycard-content">
        <h3>{blog.title}</h3>
        <p>{blog.shortDesc}</p>
        <button className="read-more">Read More</button>
      </div>
    </div>
  );
};

export default GalleryCard;
