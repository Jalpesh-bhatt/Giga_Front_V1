import {blogPosts} from "../Blogs/blogData.js";
import GalleryCard from "./GalleryCard.tsx";
// import "./Gallery.css";
import Header from '../../FrontPage/Header.tsx'
const Gallery = () => (
 <>
    <Header/>
     <div className="gallery">
    {blogPosts.map((blog) => 
    (
      <GalleryCard key={blog.id} blog={blog} />
    ))}
  </div>
 </>
);

export default Gallery;
